### Field-Theoretic Generalization Of The Euler–Lagrange Equation

For a particle, the action is

$$
S[q] = \int_{t_1}^{t_2} L(q, \dot{q}, t) dt
$$

For a field, we integrate the Lagrangian density over all spacetime:

$$
S[\phi] = \int_\Omega \mathcal{L}(\phi, \partial_\mu \phi, x^\mu) \, d^4x
$$

The field's physical evolution is determined by the stationary-action condition:

$$
\delta S = 0
$$

Introduce a variation of the field:

$$
\phi(x) \longrightarrow \phi_\epsilon(x) = \phi(x) + \epsilon \eta(x)
$$

where

- $\epsilon$ is an infinitesimal parameter.
- $\eta(x)$ is an arbitrary smooth variation.

At the spacetime boundary, we require

$$
\eta(x)|_{\partial \Omega} = 0
$$

This means that the field is fixed at the boundary.

The action becomes

$$
S[\phi_\epsilon] = \int_{\Omega} \mathcal{L}(\phi + \epsilon \eta, \partial_\mu \phi + \epsilon \partial_\mu \eta) \, d^4x
$$

The variation of the action is defined as

$$
\delta S = \frac{d S[\phi_\epsilon]}{d\epsilon} |_{\epsilon=0}
$$

$$
= \int_\Omega \left[\frac{\partial \mathcal{L}}{\partial \phi} \frac{d\phi_\epsilon}{d\epsilon} + \frac{\partial \mathcal{L}}{\partial (\partial_\mu \phi)} \frac{d (\partial_\mu \phi_\epsilon)}{d\epsilon} \right]_{\epsilon=0} \, d^4x
$$

$$
= \int_\Omega \left[\frac{\partial \mathcal{L}}{\partial \phi} \eta + \frac{\partial \mathcal{L}}{\partial (\partial_\mu \phi)} \partial_\mu \eta \right]_{\epsilon=0} \, d^4x
$$

This is the first variation of the field action.

The second term contains a derivative of the variation:

$$
\frac{\partial \mathcal{L}}{\partial (\partial_\mu \phi)} \partial_\mu \eta 
$$

Define

$$
A^\mu = \frac{\partial \mathcal{L}}{\partial (\partial_\mu \phi)}
$$

Then

$$
A^\mu \partial_\mu \eta = \partial_\mu (A^\mu \eta) + (\partial_\mu A^\mu) \eta
$$

Therefore,

$$
\begin{aligned}
\delta S
&=
\int_\Omega
\left[
\frac{\partial\mathcal L}{\partial\phi}\eta
-
\partial_\mu
\left(
\frac{\partial\mathcal L}
{\partial(\partial_\mu\phi)}
\right)\eta
\right]d^4x
\\
&\quad+
\int_\Omega
\partial_\mu
\left(
\frac{\partial\mathcal L}
{\partial(\partial_\mu\phi)}
\eta
\right)d^4x
\end{aligned}
$$

Using the four-dimensional divergence theorem, the last integral becomes a boundary integral:

$$
\int_{\partial\Omega}
\frac{\partial\mathcal L}
{\partial(\partial_\mu\phi)}
\eta\,d\Sigma_\mu
$$

But $\eta=0$ on the boundary, so this term vanishes.

Hence,

$$
\delta S
=
\int_\Omega
\left[
\frac{\partial\mathcal L}{\partial\phi}
-
\partial_\mu
\left(
\frac{\partial\mathcal L}
{\partial(\partial_\mu\phi)}
\right)
\right]\eta\,d^4x
$$

We require

$$
\delta S=0
$$

for every arbitrary variation $\eta(x)$ that vanishes at the boundary.

Thus, the Euler–Lagrange equation for a scalar field is

$$
\boxed{
\frac{\partial\mathcal L}{\partial\phi}
-
\partial_\mu
\left(
\frac{\partial\mathcal L}
{\partial(\partial_\mu\phi)}
\right)
=0
}
$$

This is the field-theoretic generalization of the particle Euler–Lagrange equation.

