### Lorentz Invariance

A Lorentz transformation is a linear, homogeneous change of coordinates from $x^\mu$ to $\bar{x}^\mu$,

$$
\bar{x}^\mu = \Lambda^\mu _\nu x^\nu 
$$

That preserves the interval $x^2$ between $x^\mu$ and the origin, where

$$
x^2 = x^\mu x_\mu = g_{\mu  \nu} x^\mu x^\nu = x^2 - c^2 t^2
$$

This means that the matrix $\Lambda^\mu _\nu$ must obey

$$
g_{\mu  \nu} \Lambda^\mu _\rho \Lambda^\nu _\sigma = g_{\rho \sigma}
$$

where, 

$$
g_{\mu \nu} = \begin{pmatrix}
-1 & 0 & 0 & 0 \\
0 & +1 & 0 & 0 \\
0 & 0 & +1 & 0 \\
0 & 0 & 0 & +1 \\
\end{pmatrix}
$$

is the Minkowski metric. Note that this set of transformations includes ordinary spatial rotations.

We start with:

$$
\bar{x}^\mu = \Lambda^\mu_\nu x^\nu
$$

Therefore,

$$
\bar{x}^2 = g_{\mu \nu} \bar{x}^\mu \bar{x}^\nu \\
= g_{\mu \nu} \Lambda^\mu _\rho x^\rho \Lambda^\nu _\sigma x^\sigma \\
= g_{\mu \nu} \Lambda^\mu _\rho \Lambda^\nu _\sigma x^\rho x^\sigma 
$$

But Lorentz invariance requires

$$
\bar{x}^2 = x^2 = g_{\rho \sigma} x^\rho x^\sigma
$$

Therefore,

$$
g_{\mu  \nu} \Lambda^\mu _\rho \Lambda^\nu _\sigma = g_{\rho \sigma}
$$

This is the fundamental Lorentz condition. The index equation can be written as 

$$
\Lambda^T g \Lambda = g
$$

Compare this with an ordinary rotation matrix $R$, which satisfies

$$
R^T R = I
$$

For Lorentz transformations, the Euclidean metric $I$ is replaced by the Minkowski metric $g$:

$$
\Lambda^T g \Lambda = g
$$

Now we want to find $\Lambda^{-1}$, so

$$
g^{-1} \Lambda^T g \Lambda = I \\
g^{-1} \Lambda^T g = \Lambda^{-1}
$$

For the Minkowski metric, 

$$
g^{-1} = g
$$

because,

$$
g^2 = I
$$

Therefore,

$$
\Lambda^{-1} = g \Lambda^T g 
$$

Now lets translate this into index notation

$$
(\Lambda^{-1})^\rho_\nu = g^{\rho \mu} \Lambda^\sigma_\mu g_{\sigma \nu}
$$

Now define

$$
\Lambda_{\nu \mu} = g_{\nu \sigma} \Lambda^\sigma_\mu
$$

Then,

$$
(\Lambda^{-1})^\rho_\nu = g^{\rho \mu} \Lambda_{\nu \mu}
$$

Notice carefully:

$$
(\Lambda^{-1})^\rho_\nu \ne \Lambda^\rho_\nu
$$

in general.

### Infinitesimal Lorentz Transformations

Suppose the Lorentz transformation is very close to the identity. The identity transformation is

$$
\Lambda^\mu_\nu = \delta^\mu_\nu
$$

A tiny Lorentz transformation can therefore be written

$$
\Lambda^\mu_\nu = \delta^\mu_\nu + \delta \omega^\mu_\nu
$$

where $\delta \omega^\mu_\nu$ is very small, $|\delta \omega| \ll 1$

Substitute this into the Lorentz condition

$$
g_{\mu  \nu} \Lambda^\mu _\rho \Lambda^\nu _\sigma = g_{\rho \sigma}
$$

Insert

$$
\Lambda^\mu_\rho = \delta^\mu_\rho + \delta \omega^\mu_\rho
$$

$$
\Lambda^\nu _\sigma = \delta^\nu_\sigma + \delta \omega^\nu_\sigma
$$

We get,

$$
g_{\mu  \nu} [\delta^\mu_\rho \delta^\nu_\sigma + \delta^\mu_\rho  \delta \omega^\nu_\sigma + \delta \omega^\mu_\rho \delta^\nu_\sigma + \delta \omega^\mu_\rho \delta \omega^\nu_\sigma] = g_{\rho \sigma} 
$$

Ignore second order term because $\delta \omega$ is infinitesimal.

$$
g_{\mu  \nu} [\delta^\mu_\rho \delta^\nu_\sigma + \delta^\mu_\rho  \delta \omega^\nu_\sigma + \delta \omega^\mu_\rho \delta^\nu_\sigma] = g_{\rho \sigma} \\

g_{\rho \sigma} + g_{\rho \nu}  \delta \omega^\nu_\sigma + g_{\mu \sigma} \delta \omega^\nu_\sigma = g_{\rho \sigma} \\

g_{\rho \nu}  \delta \omega^\nu_\sigma + g_{\mu \sigma} \delta \omega^\nu_\sigma = 0 \\

\delta \omega_{\nu \sigma} +  \delta \omega_{\sigma \nu} = 0
$$

Therefore,

$$
\delta \omega_{\nu \sigma} = - \delta \omega_{\sigma \nu} 
$$

This means that the infinitesimal Lorentz transformation is antisymmetric after lowering the first index.

A general $4 \times 4$ matrix has $16$ components. The antisymmetric matrix has $6$ independent components.

### Proper Orthochronous Lorentz Transformations

A Lorentz transformation satisfies

$$
g_{\mu  \nu} \Lambda^\mu _\rho \Lambda^\nu _\sigma = g_{\rho \sigma}
$$

Let $\rho = \sigma = 0$,

$$
g_{\mu  \nu} \Lambda^\mu_0 \Lambda^\nu_0 = g_{00} = 1
$$

We use

$$
g_{\mu \nu} = \text{diag}(1,-1,-1,-1)
$$

Therefore,

$$
(\Lambda^0_0)^2 - \Lambda^i_0 \Lambda^i_0 = 1
$$

Since $\Lambda^i_0 \Lambda^i_0 \ge 0$, we have

$$
(\Lambda^0_0)^2 \ge 1 \implies \Lambda^0_0 \ge 1, \space \Lambda^0_0 \le -1
$$

These are two disconnected possibilities. The transformations satisfying $\Lambda^0_0 \ge 1$ are called orthochronous. Intuitively, they preserve the direction of time for future-directed timelike vectors.

**What does proper mean?**

A Lorentz transformation can have $\text{det} \Lambda = 1$ or $\text{det} \Lambda = -1$. The one which has $\text{det} \Lambda = 1$ is called proper. 

$$
\text{det} \Lambda = 1 \leftrightarrow \text{proper} \\
\Lambda^0_0 \ge 1 \leftrightarrow \text{orthochronus}
$$

The subgroup satisfying both is the proper orthochronous Lorentz group, usually written

$$
SO^+(1,3)
$$

**Why infinitesimal transformations are proper and orthochronous?**

An infinitesimal Lorentz transformation looks like 

$$
\Lambda = 1 + \delta \omega
$$

where $\delta \omega$ is very small. It is therefore very close to

$$
1 = \begin{pmatrix} 
1 & 0 & 0 & 0 \\
0 & 1 & 0 & 0 \\
0 & 0 & 1 & 0 \\
0 & 0 & 0 & 1
\end{pmatrix}
$$

Since the identity has 

$$
\det(1) = 1, \text{ and } (1)^0_0 = 1 
$$

an infinitesimal transformation stays in the proper-orthochronous component.

Now consider **Parity**,

$$
\mathcal{P} = \begin{pmatrix}
1 & 0 & 0 & 0 \\
0 & -1 & 0 & 0 \\
0 & 0 & -1 & 0 \\
0 & 0 & 0 & -1 
\end{pmatrix}
$$

It gives $t \to t$, while $\mathbf{x} \to -\mathbf{x}$. Therefore it is parity.

Its determinant is $-1$, so it is improper. But $\mathcal{P}^0_0 = 1$, so it is orthochronus.

Now consider time reversal

$$
\mathcal{T} = \begin{pmatrix}
-1 & 0 & 0 & 0 \\
0 & 1 & 0 & 0 \\
0 & 0 & 1 & 0 \\
0 & 0 & 0 & 1 
\end{pmatrix}
$$

It gives $t \to -t$, while $\mathbf{x} \to \mathbf{x}$. And
its determinant is $-1$ and also $\mathcal{T}^0_0 = -1$. Therefore, time reversal is both improper and orthochronus.

**Why focus only on the proper orthochronous group?**

Because this is the part connected continuously to the identity. The transformations in this component can be generated from infinitesimal transformations. Parity and time reversal cannot be reached by continuously deforming the identity into them. So when discussing the Lorentz Lie algebra, we normally focus on

$$
SO^+(1,3)
$$


### Symmetries in quantum mechanics

In quantum mechanics, a symmetry transformation is represented by an operator acting on states. For a Lorentz transformation $\Lambda$, write this operator as

$$
U(\Lambda)
$$

For the proper orthochronous Lorentz group, $U(\Lambda)$ is unitary:

$$
U^\dagger U = I
$$

A unitary operator in quantum mechanics is, roughly, an operator that changes the description of a quantum state without changing its physical normalization or the probabilities of measurement outcomes. This preserves the probability.

Suppose we perform $\Lambda$ first then $\Lambda'$. The resulting Lorentz transformation is $\Lambda' \Lambda$. Therefore the corresponding quantum operators must satisfy

$$
U(\Lambda' \Lambda) = U(\Lambda') U(\Lambda)
$$

This simply says: Transformations performed successively in spacetime must correspond to successive operators in quantum mechanics.

Here,

$$
U(\Lambda)
$$

is similar to Lorentz transformation $\Lambda$. $\Lambda$ acts 

$$
x^\mu \to \Lambda^\mu_\nu x^\nu 
$$

But in quantum mechanics, we need an operator acting on the quantum state:

$$
| \psi' \rangle \to U(\Lambda) | \psi \rangle
$$

So,

$$
U(\Lambda' \Lambda) = U(\Lambda') U(\Lambda)
$$

means applying two quantum transformation. This is called a representation of the group.

$$
| \psi' \rangle \to U(\Lambda' \Lambda) | \psi \rangle \to U(\Lambda') U(\Lambda) | \psi \rangle
$$

Instead of making a finite transformation, suppose we make an extremely small Lorentz transformation:

$$
\Lambda = 1 + \delta \omega
$$

Here, $\delta \omega$ is very small. The corresponding quantum transformation is

$$
U(1 + \delta \omega) = I + \frac{i}{2 \hbar} \delta \omega_{\mu \nu} M^{\mu \nu}
$$

Therefore the state becomes

$$
| \psi' \rangle = U(1 + \delta \omega) | \psi \rangle
$$

Substitute the expression for $U$:

$$
| \psi' \rangle = (I + \frac{i}{2 \hbar} \delta \omega_{\mu \nu} M^{\mu \nu}) | \psi \rangle
$$

Hence,

$$
| \psi' \rangle = | \psi \rangle + \frac{i}{2 \hbar} \delta \omega_{\mu \nu} M^{\mu \nu} | \psi \rangle
$$

This is the actual effect of an infinitesimal Lorentz transformation on a quantum state. The change in the state is therefore

$$
\delta | \psi \rangle = \frac{i}{2 \hbar} \delta \omega_{\mu \nu} M^{\mu \nu} | \psi \rangle
$$

So $M^{\mu \nu}$ tells us how the quantum state changes under an infinitesimal Lorentz transformation.

**Why are $M^{\mu \nu}$ called generators?**

This is exactly analogous to ordinary quantum mechanics.

For a spatial translation,

$$
U(a) = e^{-i a p / \hbar}
$$

For a small translation,

$$
U(a) \approx I - \frac{i}{\hbar} a P
$$

Therefore,

$$
\delta | \psi \rangle = - \frac{i}{\hbar} a P | \psi \rangle
$$

So, $P$ generates translations.

Similarly, for rotation,

$$
U(R) = e^{-i \theta \cdot J / \hbar}
$$

For a small rotation,

$$
U(R) \approx I - \frac{i}{\hbar} \theta \cdot J
$$

Therefore,

$$
\delta | \psi \rangle = - \frac{i}{\hbar}  \theta \cdot J | \psi \rangle
$$

Thus, $J$ generates rotation.

Likewise, $M^{\mu \nu}$ generates Lorentz transformation. Since,

$$
M^{\mu \nu} = - M^{\nu \mu}
$$

we know that there are 6 independent components. They are

$$
M^{01}, M^{02}, M^{03}
$$

and

$$
M^{12}, M^{23}, M^{31}
$$

These naturally separate into three boosts and rotation respectively. That's why Lorentz transformations have $6$ independent generators.

**The Conjugation Equation**

$$
U(\Lambda)^{-1} U(\Lambda') U(\Lambda) = U(\Lambda^{-1} \Lambda' \Lambda)
$$

Start with

$$
| \psi \rangle
$$

Apply $U(\Lambda)$:

$$
| \psi_1 \rangle = U(\Lambda) | \psi \rangle
$$

Then apply $U(\Lambda')$:

$$
| \psi_2 \rangle = U(\Lambda') U(\Lambda) | \psi \rangle
$$

Then apply $U(\Lambda^{-1})$,

$$
| \psi_3 \rangle = U(\Lambda^{-1}) U(\Lambda') U(\Lambda) | \psi \rangle
$$

The group property says this is equivalent to

$$
| \psi_3 \rangle = U(\Lambda^{-1} \Lambda' \Lambda) | \psi \rangle
$$

If you transform the state, perform another transformation, and transform back, the middle transformation has itself been changed according to $\Lambda^{-1}\Lambda'\Lambda$.

Now let $\Lambda'$ be infinitesimal.

$$
\Lambda = 1 + \delta \omega'
$$

$$
U(1 + \delta \omega) = I + \frac{i}{2 \hbar} \delta \omega_{\mu \nu}' M^{\mu \nu}
$$

Put this into

$$
U(\Lambda^{-1}) U(\Lambda') U(\Lambda) = U^{-1} (I + \frac{i}{2 \hbar} \delta \omega_{\mu \nu}' M^{\mu \nu}) U\\
= I + \frac{i}{2 \hbar} \delta \omega_{\mu \nu}' U^{-1} M^{\mu \nu} U
$$

On the other hand, the transformed infinitesimal parameter is

$$
\delta \omega_{\rho \sigma}'' = \Lambda^\mu_\rho \Lambda^\nu_\sigma \delta \omega_{\mu \nu}'
$$

Therefore,

$$
I + \frac{i}{2 \hbar} \delta \omega_{\mu \nu}' U^{-1} M^{\mu \nu} U = I + \frac{i}{2 \hbar} \delta \omega_{\mu \nu}' \Lambda^\mu_\rho \Lambda^\nu_\sigma M^{\rho \sigma}
$$

Thus,

$$
U^{-1} M^{\mu \nu} U = \Lambda^\mu_\rho \Lambda^\nu_\sigma M^{\rho \sigma}
$$

Extra Note: Lorentz transformation satisfies 

$$
\Lambda^\mu_\rho \Lambda^\nu_\sigma g^{\rho \sigma} = g^{\mu \nu}
$$

For an infinitesimal transformation,

$$
\Lambda^\mu_\nu = \delta^\mu_\nu + \omega^\mu_\nu
$$

where Lorentz condition gives

$$
\omega_{\mu \nu} = - \omega_{\mu \nu}
$$

Therefore, only the antisymmetric part of $M^{\mu\nu}$ can contribute to the contraction

$$
\delta \omega_{\mu \nu}' M^{\mu \nu}
$$

Therefore, we choose $M$ to be antisymmetric

$$
M^{\mu \nu} = - M^{\nu \mu}
$$

Now for commutation relationship, we start with

$$
U^{-1} M^{\mu \nu} U
$$

$$
= (I - \frac{i}{2 \hbar} \delta \omega_{\rho \sigma} M^{\rho \sigma}) M^{\mu \nu} (I + \frac{i}{2 \hbar} \delta \omega_{\alpha \beta} M^{\alpha \beta})
$$

Keeping only first order term,

$$
U^{-1} M^{\mu \nu} U = M^{\mu \nu} + \frac{i}{2 \hbar} \delta \omega_{\rho \sigma} M^{\mu \nu} M^{\rho \sigma} - \frac{i}{2 \hbar} \delta \omega_{\rho \sigma} M^{\rho \sigma} M^{\mu \nu}
$$

Therefore,

$$
U^{-1} M^{\mu \nu} U = M^{\mu \nu} + \frac{i}{2 \hbar} \delta \omega_{\rho \sigma} [M^{\mu \nu}, M^{\rho \sigma}]
$$

This is where the commutator comes from. It is simply the first-order effect of conjugating an operator.

**A scalar field has no Lorentz index, so under a Lorentz transformation it behaves like a scalar.**

In QFT, 

$$
\phi(x)
$$

is an operator, not an ordinary function. Here, $x = (ct, \mathbf{x})$ is a spacetime point. For example, acting on a state,

$$
\phi(x) | \psi \rangle
$$

produces another quantum state. This is different from a classical scalar field such as

$$
\phi(x) = \phi(t, \mathbf{x})
$$

although the transformation law will look similar.

We start with ordinary QM: time evolution. In Heisenberg picture,

$$
\phi(\mathbf{x}, t) = e^{iHt/\hbar} \phi(\mathbf{x}, 0) e^{-iHt/\hbar}
$$

Start with the Schrödinger equation

$$
i \hbar \frac{d}{dt} | \psi(t) \rangle = H | \psi(t) \rangle
$$

If $H$ is time independent, then 

$$
| \psi(t) \rangle = e^{-iHt/\hbar} | \psi(0) \rangle
$$

So the operator 

$$
U(t) = e^{-iHt/\hbar}
$$ 

is the time-evolution operator.

In the Schrödinger picture, operators such as $\phi(\mathbf x)$ are usually time-independent. Suppose we want the expectation value of $\phi$:

$$
\langle \phi \rangle_t = \langle \psi(t) | \phi(\mathbf{x}) | \psi(t) \rangle
$$

$$
\langle \phi \rangle_t = \langle \psi(0) | e^{+iHt/\hbar} \phi(\mathbf{x}) e^{-iHt/\hbar} | \psi(0) \rangle
$$

Instead of allowing the state to evolve, keep the state at $t=0$ and define a time-dependent operator that produces the same physical predictions.

So define:

$$
\phi_H(\mathbf{x}, t) = e^{+iHt/\hbar} \phi(\mathbf{x}) e^{-iHt/\hbar}
$$

and keep:

$$
| \psi_H \rangle = | \psi(0)\rangle
$$

Then,

$$
\langle \phi_t \rangle = \langle \psi_H | \phi_H(\mathbf{x}, t) | \psi_H \rangle
$$

So the Heisenberg operator is essentially what you get when you transfer the time evolution from the state onto the observable.

For ordinary QM, we might write

$$
A_H(t) = e^{iHt/\hbar} A e^{-iHt/\hbar}
$$

In relativistic quantum field theory, we want to treat space and time together. So instead of merely asking how an operator changes under time translations,

$$
A(t) = e^{iHt/\hbar} A e^{-iHt/\hbar}
$$

we ask how a field changes under a spacetime translation.

That leads to

$$
\phi(x) = e^{+iP_\mu x^\mu/\hbar} \phi(0) e^{-iP_\mu x^\mu/\hbar}
$$

This is the relativistic generalization of

$$
\phi(t) =  e^{iHt/\hbar} \phi(0) e^{-iHt/\hbar}
$$

Because $H$ generates time translations.

For a small time translation $\delta t$,

$$
U(\delta t) = I - \frac{i}{\hbar} H \delta t
$$

Therefore,

$$
| \psi(t + \delta t) \rangle = (I - \frac{i}{\hbar} H \delta t) | \psi(t) \rangle 
$$

So

$$ \boxed{H=\text{generator of time translations}.} $$

This is exactly analogous to

$$ \boxed{P_i=\text{generator of spatial translations}.} $$

In special relativity, we don't want to write separate transformations for space and time.

$$
x^\mu = (ct, x)
$$

Similarly, define the four-momentum

$$
P^\mu 
$$

Then spacetime translations are generated collectively by $P^\mu$. The relativistic version of

$$
e^{iHt/\hbar} \phi(0) e^{-iHt/\hbar}
$$

is therefore,

$$
e^{i P \cdot x/\hbar} \phi(0) e^{-iP \cdot x/\hbar}
$$

The dot product is Lorentz invariant:

$$
P \cdot x = P^\mu x_\mu = \mathbf{P} \cdot \mathbf{x} - Ht
$$

with $x^0 = ct$ when $P^0 = H/c$,

A spatial translation is generated by momentum.

For one spatial direction,

$$
T(a) = e^{-iPa/\hbar}
$$

The dot product appears because there are three spatial directions:

$$
\mathbf{P} \cdot \mathbf{a} = P_x a_x + P_y a_y + P_z a_z
$$

For time translation, we know

$$
| \psi(t) \rangle = e^{-iHt/\hbar} | \psi(0) \rangle
$$

Space and time are not fundamentally separate. They form one spacetime.

Therefore,

$$
P \cdot x = P^\mu x_\mu = \mathbf{P} \cdot \mathbf{x} - Ht
$$

corresponds to spacetime translation. Now lets define translation operator

$$
T(a) = e^{-i P^\mu a_\mu/\hbar}
$$

Here, $a^\mu$ is a displacement in spacetime. For an infinitesimal translation,

$$
T(\delta a) = I - \frac{i}{\hbar} \delta a_\mu P^\mu
$$

Therefore,

$$
| \psi' \rangle = | \psi \rangle - \frac{i}{\hbar} \delta a_\mu P^\mu | \psi \rangle
$$

So again,

$$ 
\boxed{P^\mu\text{ generates translations.}} 
$$

So the field transform as

$$
T(a)^{-1} \phi(x) T(a) = \phi(x - a)
$$

**What happens if we Lorentz transform the field?**

A Lorentz transformation changes the spacetime point:

$$
x \to x' = \Lambda x
$$

For a scalar quantity, the value does not acquire an extra matrix or index. Therefore the quantum field should satisfy

$$
U(\Lambda)^{-1} \phi(x) U(\Lambda) = \phi(\Lambda^{-1}x)
$$

Compare this with an ordinary scalar function.

If

$$
x' = \Lambda x \to x = \Lambda^{-1} x'
$$

A scalar field satisfies

$$
\phi'(x') = \phi(x) = \phi(\Lambda^{-1} x')
$$

The same structure appears in the quantum operator equation.

Now unlike $\phi$, its derivative $\partial^\mu \phi$ has a Lorentz index. Therefore it must transform as a vector.

Start with

$$
U(\Lambda)^{-1} \phi(x) U(\Lambda) = \phi(\Lambda^{-1}x)
$$

Differentiate both sides with respect to $x$.

$$
\phi(\Lambda^{-1}x) = \phi(\bar{x})
$$

We want $\partial^\mu \phi(\bar{x})$. Apply chain rule,

$$
\bar{x}^\rho = (\Lambda^{-1})^\rho_\nu x^\nu
$$

Therefore,

$$
\frac{\partial \bar{x}^\rho}{\partial x^\nu} = (\Lambda^{-1})^\rho_\nu
$$

By the chain rule,

$$
\frac{\partial}{\partial x^\nu} \phi(\bar{x}) = \frac{\partial \bar{x}^\rho}{\partial x^\nu} \frac{\partial}{\partial \bar{x}^\rho } \phi(\bar{x})
$$

Thus,

$$
\partial_\nu \phi(\bar{x}) = (\Lambda^{-1})^\rho_\nu \bar{\partial}_\rho \phi(\bar{x})
$$

After raising the index appropriately, this can be written in the form used in your text:

$$
U(\Lambda)^{-1} \partial^\mu \phi(x) U(\Lambda) = \Lambda^\mu_\rho \bar{\partial}^\rho \phi(\Lambda^{-1}x)
$$

Thus important physical point is:

$$
\boxed{\partial^\mu \phi \text{ transforms as a four vector.}}
$$

therefore, the Klein-Gordon equation,

$$
(- \partial^2 + m^2 / \hbar^2 c^2) \phi = 0
$$

is Lorentz invariant.

***

