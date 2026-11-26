### Formal Mathematical System

A formal mathematical system consists of three fundamental ingredients:

- **Axioms** - Statements started as an initial assumption without proof.
- **Inference rules** - Rules that allow us to derive new statements from existing statements.
- **Theorems** - Statements that can be derived from the axioms using inference rules.

The important distinction is between two concepts.

- **Truth** - A mathematical statement is true according to the intended interpretation of mathematics.
- **Provability** - A mathematical statement can be derived from the axioms using the permitted inference rules.

We might initially assume that these two concepts are equivalent:

$$
\text{True} \leftrightarrow \text{Provable}
$$

Gödel demonstrated that, for sufficiently powerful formal systems, this equivalence cannot hold.

### Completeness

A formal system is called *syntactically* complete if, for every statement $P$ expressible in that system, it can prove either $P$ or its negation.

In other words,

$$
\forall P, \qquad \vdash P \, \, \, \text{or} \, \, \, \vdash \neg P
$$

Here, $\vdash$ means can be formally proven.

A system is incomplete if there exists at least one statement $G$ such that:

$$
\nvdash G \,\,\, \text{and} \,\,\, \nvdash \neg G
$$

That is, neither the statement nor its negation can be proven within the system.


### Gödel's Construction

Gödel's theorem does not apply to every mathematical system. It applies to formal systems satisfying certain conditions.

**A. The system must be consistent**

A system is consistent if it cannot prove a contradiction. 

It must not be possible to derive both $P$ and $\neg P$. If a system can prove a contradiction, classical logic allows arbitrary statements to be derived from that contradiction. Such a system is not mathematically useful.

**B. The system must be sufficiently powerful**

It must be capable of expressing elementary arithmetic. In particular, it needs enough expressive power to reason about natural numbers and operations such as:

$$
+, \qquad \times, \qquad =
$$

Peano Arithmetic is sufficiently powerful.

**C. The axioms must be effectively axiomatizable**

There must be a mechanical procedure for recognizing the axioms (or enumerating them). Gödel's construction relies on encoding mathematical proofs and statements into arithmetic.

A system with an arbitrary, non-computable collection of axioms does not necessarily satisfy this requirement.

**Peano Arithmetic (PA)**

PA is a formal system that describes the natural numbers using axioms governing zero, successor, addition, multiplication, and mathematical induction.

It is powerful enough to express the mathematics needed for Gödel's construction.


### Gödel's Numbering

Gödel discovered a way to make arithmetic describe:

**Mathematical statements and mathematical proofs themselves.**

Suppose we have a formal mathematical language containing symbols such as:

$$
\begin{array}{|c|c|}
\hline
\text{Symbol} & \text{Gödel number}\\
\hline
0 & 1 \\
S(\text{successor}) & 2 \\
+ & 3 \\
\times & 4 \\
= & 5 \\
\neg & 6 \\
\forall & 7 \\
\to & 8 \\
\hline
\end{array}
$$

These numbers are illustrative; Gödel used a more systematic encoding.

Now every mathematical expression can be represented as a sequence of integers.

For example:

$$
S(0) = 1
$$

Its symbolic sequence could be encoded as:

$$
(2,1,5,...)
$$

We can then encode the entire sequence into a single natural number.

One possible encoding method uses prime factorization.

For a sequence:

$$
(a_1, a_2, ...., a_n)
$$

we can construct:

$$
N = p_1^{a_1} p_2^{a_2} ... p_n^{a_n}
$$

where $p_i$ is the $i$-th prime number. 

For example, the sequence $(2,1,3)$ becomes:

$$
N = 2^2 \times 3^1 \times 5^3 = 1500
$$

The important property is that the encoding can be decoded uniquely.

Thus,

$$
\text{Mathematical Expression} \leftrightarrow \text{Natural Numbers}
$$

We can encode:
- Individual mathematical symbols.
- Entire mathematical statements.
- Sequences of mathematical statements.
- Complete mathematical proofs.
This gives us something extraordinary.

We can use arithmetic to talk about mathematical statements and proofs.

Suppose $P$ is a mathematical statement. Let:

$$
\ulcorner P \urcorner
$$

represent the Gödel number of $P$.

Similarly, suppose $Q$ is a proof. We can represent its Gödel number as:

$$
\ulcorner Q \urcorner
$$

**Is $Q$ a valid proof of $P$?** 

A proof is a finite sequence of symbols. Checking whether it follows the formal rules is a mechanical process.

Consequently, we can construct an arithmetic relation:

$$
\text{Proof}_T(y, x)
$$

$y$ is the Gödel number of a valid proof, in system $T$, of the statement whose Gödel number is $x$.

We can then define:

$$
\text{Prov}_T(x) \equiv \exist y \, \text{Proof}_T(y, x)
$$

There exists a valid proof of the statement represented by $x$ in system $T$. 

A mathematical system that originally describes natural numbers can now describe its own proofs using arithmetic.

This is the foundation of Gödel's incompleteness theorem.


### Constructing the Gödel Sentence

Consider an ordinary sentence: 

*"This sentence is not provable."*

It appears to refer to itself. Gödel found a way to construct a mathematically precise version of this idea inside arithmetic.

Let's call this statement $G$.

Its intended meaning is:

$$
G = \text{This statement is not provable in } T
$$

Using our provability predicate, we can express this as:

$$
G \equiv \neg \text{Prov}_T(\ulcorner G \urcorner)
$$

In words,

*"There does not exist a proof of this statement in system $T$."*

But how can mathematics construct a statement that refers to its own Gödel number?

**Diagonal Lemma**

The diagonal lemma is a mathematical result that allows us to construct self-referential statements.

In simplified terms, it says:

For any suitable arithmetic formula $\varphi(x)$ containing one free variable, there exists a sentence $G$ such that:

$$
T \vdash G \leftrightarrow \varphi(\ulcorner G \urcorner)
$$

Now choose:

$$
\varphi(x) = \neg \text{Prov}_T(x)
$$

The diagonal lemma guarantees that there exists a sentence $G$ such that:

$$
T \vdash G \leftrightarrow \neg \text{Prov}_T(\ulcorner G \urcorner)
$$

This is the Gödel sentence.

We have constructed a mathematical statement that talks about its own provability. $G$ is true precisely when $G$ is not provable in $T$.

Let's consider two possibilities.

**Suppose $G$ is provable**

$$
T \vdash G
$$

If $T$ can prove $G$, then there must exist a valid proof of $G$.

Therefore:

$$
T \vdash \text{Prov}_T(\ulcorner G \urcorner)
$$

But from the definition of the Gödel sentence:

$$
T \vdash G \leftrightarrow \neg \text{Prov}_T(\ulcorner G \urcorner)
$$

Since we assumed:

$$
T \vdash G
$$

We now have both:

$$
T \vdash  \text{Prov}_T(\ulcorner G \urcorner)
$$

and

$$
T \vdash \neg \text{Prov}_T(\ulcorner G \urcorner)
$$

This is a contradiction.

Therefore, if $T$ is consistent:

$$
T \nvdash G
$$

The system cannot prove its own Gödel sentence.

**Can the system prove that $G$ is false?**

We now consider:

$$
\neg G
$$

Remember:

$$
G \equiv \neg \text{Prov}_T(\ulcorner G \urcorner)
$$

Therefore, informally:

$$
\neg G \equiv \text{Prov}_T(\ulcorner G \urcorner)
$$

This means that $G$ is provable in $T$. But we have already established that $G$ cannot be proven if $T$ is consistent.

In Gödel's original proof, a stronger condition called omega-consistency was used to rule this out.

Omega-consistency roughly means that the system cannot prove that some natural number has a particular property while simultaneously proving that no natural number has that property for every natural number.

Under this condition:

$$
T \nvdash \neg G
$$

Thus neither $G$ nor its negation can be proven.

### Is the Gödel sentence actually true?

We have established that, under the appropriate consistency assumptions:

$$
T \nvdash G
$$

But remember what $G$ says:

$$
G = \text{There is no proof of } G \text{ in } T
$$

If the system is consistent, and we are interpreting arithmetic in the ordinary natural numbers, then there really is no natural number encoding a valid proof of $G$.

Therefore, $G$ is true in the standard model of arithmetic.

$$
\mathbb{N} \models G
$$

This means that $G$ is true in the standard natural numbers.

Consequently,

$$
\mathbb{N} \models G
\quad \text{but} \quad
T \nvdash G
$$


### Gödel's First Incompleteness Theorem

Let $T$ be a consistent, effectively axiomatized formal system sufficiently powerful to express elementary arithmetic.

Then there exists a mathematical statement $G$ such that neither $G$ nor its negation can be proven in $T$.

$$
\boxed{T\nvdash G\quad\land\quad T\nvdash\neg G}
$$

In particular, $T$ is syntactically incomplete.


### Can a mathematical system prove that it is consistent?

Suppose our formal system is $T$. Consistency means that there is no valid proof of a contradiction.

We can represent this using the provability predicate:

$$
\text{Prov}_T(\ulcorner 0 = 1 \urcorner)
$$

This means that there exists a proof of $0=1$ in system $T$."

Since $0=1$ is a contradiction, consistency can be expressed as:

$$
\text{Con}(T) \equiv \neg \text{Prov}_T(\ulcorner 0 = 1 \urcorner)
$$

In words, there is no proof of a contradiction in system $T$.

The connection to the first theorem, we established that our Godel sentence:

$$
G \leftrightarrow \neg \text{Prov}_T(\ulcorner G \urcorner)
$$

cannot be proven in $T$

$$
T \nvdash G
$$

Now consider the relationship between consistency and $G$. If $T$ is inconsistent, it can prove everything, including $G$. 

Therefore, if $T$ is consistent, it must not have a proof of $G$.

Under the usual formalization conditions, we can establish:

$$
T \vdash \text{Con}(T) \to G
$$

If $T$ is consistent, then its Gödel sentence is true.

Now suppose that $T$ could prove its own consistency:

$$
T\vdash\operatorname{Con}(T)
$$

Since:

$$
T\vdash\operatorname{Con}(T)\rightarrow G
$$

we could derive:

$$
T\vdash G
$$

But the first incompleteness theorem tells us that, assuming consistency:

$$
T\nvdash G
$$

We have reached a contradiction.

Therefore:

$$
T\nvdash\operatorname{Con}(T)
$$

This is the central idea behind the second incompleteness theorem.

### Gödel's Second Incompleteness Theorem

Let $T$ be a consistent, effectively axiomatized formal system sufficiently powerful to represent elementary arithmetic, with the usual conditions on its formal provability predicate.

Then:

$$
\boxed{T\nvdash\operatorname{Con}(T)}
$$

In other words, the system cannot prove its own consistency using its own axioms and inference rules.