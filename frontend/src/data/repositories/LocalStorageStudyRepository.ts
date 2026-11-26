import type { Study } from '../../domain/entities/Study';
import type { StudyRepository } from '../../domain/repositories/StudyRepository';
import { SEED_STUDIES } from '../seed/seedStudies';

export const VAULT_STORAGE_KEY = 'physika.vault.v1';

type StoredStudy = Study & {
  favoriteOverridden?: boolean;
};

const SEED_BY_ID = new Map(SEED_STUDIES.map((study) => [study.id, study]));

const resolveFavoriteOverridden = (
  seed: Study | undefined,
  current: StoredStudy | undefined,
  favorite: boolean,
): boolean | undefined => {
  if (!seed) return current?.favoriteOverridden;
  if (current && favorite === current.favorite) return current.favoriteOverridden === true;
  return favorite !== seed.favorite;
};

const isStudy = (value: unknown): value is Study => {
  if (!value || typeof value !== 'object') return false;
  const study = value as Partial<Study>;
  return (
    typeof study.id === 'string' &&
    typeof study.title === 'string' &&
    typeof study.subjectId === 'string' &&
    typeof study.content === 'string' &&
    typeof study.createdAt === 'string'
  );
};

const sortStudies = (studies: StoredStudy[]): StoredStudy[] =>
  [...studies].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

export class LocalStorageStudyRepository implements StudyRepository {
  private studies: StoredStudy[];
  private readonly listeners = new Set<() => void>();

  constructor(private readonly storageKey = VAULT_STORAGE_KEY) {
    this.studies = sortStudies(this.load());
    window.addEventListener('storage', this.handleStorageEvent);
  }

  async list(): Promise<Study[]> {
    return this.studies.map((study) => ({ ...study }));
  }

  async findById(id: string): Promise<Study | null> {
    const study = this.studies.find((entry) => entry.id === id);
    return study ? { ...study } : null;
  }

  async save(study: Study): Promise<Study> {
    const current = this.studies.find((entry) => entry.id === study.id);
    const nextStudy: StoredStudy = {
      ...study,
      favoriteOverridden: resolveFavoriteOverridden(
        SEED_BY_ID.get(study.id),
        current,
        study.favorite,
      ),
    };
    const exists = Boolean(current);
    const next = exists
      ? this.studies.map((entry) => (entry.id === study.id ? nextStudy : entry))
      : [nextStudy, ...this.studies];

    this.studies = sortStudies(next);
    this.persist();
    this.notify();
    return { ...study };
  }

  async update(id: string, patch: Partial<Study>): Promise<Study | null> {
    const current = this.studies.find((entry) => entry.id === id);
    if (!current) return null;

    const favorite = patch.favorite !== undefined ? patch.favorite : current.favorite;
    const next: StoredStudy = {
      ...current,
      ...patch,
      id: current.id,
      updatedAt: new Date().toISOString(),
      favorite,
      favoriteOverridden: resolveFavoriteOverridden(SEED_BY_ID.get(id), current, favorite),
    };

    this.studies = this.studies.map((entry) => (entry.id === id ? next : entry));
    this.persist();
    this.notify();
    return { ...next };
  }

  async remove(id: string): Promise<void> {
    const next = this.studies.filter((entry) => entry.id !== id);
    if (next.length === this.studies.length) return;

    this.studies = next;
    this.persist();
    this.notify();
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private load(): StoredStudy[] {
    const seeds = SEED_STUDIES.map((study) => ({ ...study }));
    try {
      const raw = window.localStorage.getItem(this.storageKey);
      if (!raw) {
        window.localStorage.setItem(this.storageKey, JSON.stringify(seeds));
        return seeds;
      }

      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) return seeds;

      return this.syncStudies(parsed, seeds);
    } catch {
      return seeds;
    }
  }

  private syncStudies(parsed: unknown[], seeds: StoredStudy[]): StoredStudy[] {
    const valid = parsed.filter(isStudy) as StoredStudy[];
    const stored = valid.length > 0 || parsed.length === 0 ? valid : seeds;
    const seedById = new Map(seeds.map((seed) => [seed.id, seed]));
    const seen = new Set<string>();
    let changed = parsed.length !== valid.length;

    const synced: StoredStudy[] = [];
    for (const study of stored) {
      const seed = seedById.get(study.id);
      if (!seed) {
        if (study.provenance === 'seed') {
          changed = true;
          continue;
        }
        synced.push(study);
        continue;
      }

      seen.add(study.id);
      const favoriteOverridden = study.favoriteOverridden === true;
      const next: StoredStudy = {
        ...seed,
        favorite: favoriteOverridden ? study.favorite : seed.favorite,
        favoriteOverridden,
        updatedAt: study.updatedAt,
      };
      if (JSON.stringify(next) !== JSON.stringify(study)) changed = true;
      synced.push(next);
    }

    for (const seed of seeds) {
      if (seen.has(seed.id)) continue;
      synced.push({ ...seed, favoriteOverridden: false });
      changed = true;
    }

    if (changed) {
      window.localStorage.setItem(this.storageKey, JSON.stringify(synced));
    }

    return synced;
  }

  private persist(): void {
    window.localStorage.setItem(this.storageKey, JSON.stringify(this.studies));
  }

  private notify(): void {
    this.listeners.forEach((listener) => listener());
  }

  private readonly handleStorageEvent = (event: StorageEvent): void => {
    if (event.key !== this.storageKey || !event.newValue) return;

    try {
      const parsed: unknown = JSON.parse(event.newValue);
      if (Array.isArray(parsed)) {
        this.studies = sortStudies(this.syncStudies(parsed, SEED_STUDIES));
        this.notify();
      }
    } catch {
      // Ignore malformed cross-tab payloads.
    }
  };
}
