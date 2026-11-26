### Classical Formulation

Consider a particle moving from position $x_a$ at time $t_a$ to position $x_b$ at time $t_b$.

There are infinitely many mathematically possible paths connecting these two spacetime points.

Let the actual trajectory be $x(t)$. Now introduce a slightly different trajectory:

$$
x_\epsilon(t) = x(t) + \epsilon \eta(t)
$$

- $x(t)$ is the actual trajectory
- $\epsilon$ is infinitesimally small parameter
- $\eta(t)$ is an arbitrary smooth function describing the variation

Since the initial and final positions are fixed, the variation must vanish at the endpoints:

$$
\eta(t_a) = \eta(t_b) = 0
$$

The action is a functional of the trajectory:

$$
S[x] = \int^{t_b}_{t_a} L(x, \dot{x}, t) dt
$$

For the varied trajectory,

$$
S[x_\epsilon] = \int^{t_b}_{t_a} L(x + \epsilon \eta, \dot{x} + \epsilon \dot{\eta}, t) dt
$$

The principle of stationary action states that the physical trajectory makes the action stationary:

$$
\frac{d S[x_\epsilon]}{d \epsilon} |_{\epsilon = 0} = 0
$$

This is equivalent to saying that the first-order change in the action vanishes:

$$
\delta S = 0
$$

Now if we differentiate with respect to $\epsilon$,

$$
\frac{d S[x_\epsilon]}{d\epsilon} = \int_{t_a}^{t_b} \frac{dL}{d\epsilon} dt
$$

where,

$$
\frac{dL}{d\epsilon} = \frac{\partial L}{\partial x} \frac{\partial x_\epsilon}{\partial \epsilon} + \frac{\partial L}{\partial \dot{x}} \frac{\partial \dot{x}_\epsilon}{\partial \epsilon}
$$

So,

$$
\delta S = \int_{t_a}^{t_b} (\frac{\partial L}{\partial x} \eta + \frac{\partial L}{\partial \dot{x}} \dot{\eta}) dt
$$

Now we integrate each term seperately. Integrating second term using integration by parts,

$$
\int u dv = uv - \int v du
$$

$$
u = \frac{\partial L}{\partial \dot{x}}, \qquad dv = \dot{\eta} \, dt
$$

Therefore,

$$
\int \frac{\partial L}{\partial \dot{x}} \dot{\eta} \, dt = [\frac{\partial L}{\partial \dot{x}} \eta]_{t_a}^{t_b} - \int_{t_a}^{t_b} \frac{d}{dt} (\frac{\partial L}{\partial \dot{x}}) \, \eta \, dt
$$

Since,

$$
\eta(t_a) = \eta(t_b) = 0
$$

$$
[\frac{\partial L}{\partial \dot{x}} \eta]_{t_a}^{t_b} = 0
$$

Plugging all of the results back to the $\delta S = 0$, we get

$$
\delta S = \int_{t_a}^{t_b} (\frac{\partial L}{\partial x} \eta - \frac{d}{dt} (\frac{\partial L}{\partial \dot{x}}) \eta) dt
$$

$$
\delta S = \int_{t_a}^{t_b} [\frac{d}{dt} (\frac{\partial L}{\partial \dot{x}}) - \frac{\partial L}{\partial x}] \eta(t) \, dt = 0
$$

Therefore, for arbitrary $\eta$, the physical trajectory satisfies the Euler-Lagrange equation:

$$
\frac{d}{dt} \frac{\partial L}{\partial \dot{x}} - \frac{\partial L}{\partial x} = 0
$$

In other words, classical mechanics selects a particular trajectory from all mathematically possible trajectories.

The Lagrangian which recovers the Newton's law of motion is

$$
L = T - V = \frac{1}{2}m\dot{x}^2 - V(x, t)
$$

### Feynman Formulation

A quantum particle does not travel along just one path between two points. Instead, its behaviour is described by contributions from every possible path connecting those points.

Suppose a particle travels from $A$ to $B$. Rather than selecting only the classical trajectory, we associate an amplitude with every possible trajectory.

The amplitude associated with a path is

$$
e^{iS[x(t)]/\hbar}
$$

where, $S[x(t)]$ is the action evaluated along that particular path.

The action provides a quantity with dimensions of energy multiplied by time. Dividing by $\hbar$ makes the exponent dimensionless.

The total amplitude is obtained by summing over all possible paths.

The path integral is therefore

$$
K(x_b, t_b; x_a, t_a) = \int_{x(t_a)=x_a}^{x(t_b)=x_b} \mathcal{D} x(t) \, e^{\frac{i}{\hbar} S[x(t)]}
$$

This is the Feynman propagator in the path integral formulation. 

The notation $\mathcal{D}x(t)$ represents integration over all possible paths satisfying the boundary conditions.

Unlike an ordinary integral, this is a functional integral: we integrate over functions rather than numerical variables.

Imagine two possible paths connecting the same initial and final points.

Each path contributes a complex amplitude:

$$
A_1 = e^{iS_1/\hbar}
$$

$$
A_2 = e^{iS_2/\hbar}
$$

Their combined amplitude is

$$
A = A_1 + A_2
$$

The probability is proportional to the squared magnitude:

$$
P \propto [A_1 + A_2]^2
$$

Expanding,

$$
P \propto 2 + 2 \cos(\frac{S_1 - S_2}{\hbar})
$$

This proportional term is an interference weight not necessarily a normalized probability or probability density.

There are infinitely many possible paths connecting two spacetime points. We therefore need to sum the contributions from all of them.

$$
K(x_b, t_b; x_a, t_a) = \int_{x(t_a)=x_a}^{x(t_b)=x_b} \mathcal{D} x(t) \, e^{\frac{i}{\hbar} S[x(t)]}
$$

To integrate over all possible paths, we divide the time interval into many small intervals.

$$
T = t_b - t_a
$$

and divide it into $N$ equal intervals:

$$
\epsilon = \frac{T}{N}
$$

The corresponding time points are

$$
t_0, t_1, t_2, ..., t_N
$$

where,

$$
t_0 = t_a, \qquad t_N = t_b
$$

At each intermediate time, the particle can have many possible positions:

$$
x_0, x_1, x_2, ..., x_N
$$

The initial and final positions are fixed:

$$
x_0 = x_a, \qquad x_N = x_b
$$

Its action can be approximated by

$$
S \approx \sum_{j=0}^{N-1} \epsilon L(x_j, \frac{x_{j+1} - x_j}{\epsilon}, t_j)
$$

Each sequence contributes a phase:

$$
e^{iS/\hbar}
$$

We now integrate over all possible intermediate positions.

$$
K \sim \int dx_1 dx_2 ... dx_{N-1} e^{iS/\hbar}
$$

Taking the limit as the time intervals become infinitesimally small,

$$
N \to \infin, \qquad \epsilon \to 0
$$

we obtain the functional integral:

$$
K = \int \mathcal{D}x(t) \, e^{iS[x]/\hbar}
$$

Let us connect the path integral to the usual wavefunction formulation. Suppose the particle initially has a wavefunction 

$$
\psi(x_a, t_a)
$$

We want to calculate its wavefunction at a later time:

$$
\psi(x_b, t_b)
$$

The propagator provides the connection:

$$
\psi(x_b, t_b) = \int^{+\infin}_{-\infin} K(x_b, t_b; x_a, t_a) \psi(x_a, t_a) dx_a
$$

This means that:
- Particle can be initially found at positions $x_a$. 
- For each initial position, we calculate the transistion amplitude to $x_b$. 
- We multiply that amplitude by the initial wavefunction. 
- We integrate over all initial positions. 

The result is the final wavefunction. The probability density is then given by

$$
\rho(x_b, t_b) = |\psi(x_b, t_b)|^2
$$

And the probability of detecting the particle within an interval $[x_1,x_2]$ is

$$
P(x_1 \leq x_b \leq x_2) = \int_{x_1}^{x_2} |\psi(x_b,t_b)|^2 \, dx_b
$$

The propagator $K$ is a transistion amplitude kernel. The wavefunction $\psi$ is a probability amplitude. The squared modulus of the wavefunction gives the probability density.

In particular, $K$ itself is not generally a probability density.


### Free Particle Path Integral

Consider a free particle moving from $x_a$ to $x_b$. There is no potential energy:

$$
V(x) = 0
$$

Therefore, its Lagrangian is

$$
L = \frac{1}{2}m\ddot{x}^2
$$

And its action is

$$
S[x(t)] = \int_{t_a}^{t_b} \frac{1}{2} m \dot{x}^2 dt
$$

The path integral becomes

$$
K = \int \mathcal{D}x(t) \, \exp[\frac{i}{\hbar} \int_{t_a}^{t_b} \frac{1}{2} m \dot{x}^2 dt]
$$

Evaluating this Gaussian functional integral gives

$$
K(x_b, t_b; x_a, t_a) = \sqrt{\frac{m}{2 \pi i \hbar T}} \exp[\frac{iS_{cl}}{\hbar}]
$$

where,

$$
T=t_b - t_a
$$

$$
S_{cl} = \frac{m(x_b - x_a)^2}{2 T}
$$

This is exactly the classical action of a free particle.

$$
S_{cl} = \int_{t_a}^{t_b} \frac{1}{2} m \dot{x}_{cl}^2 dt = \frac{m(x_b - x_a)^2}{2T}
$$

The classical action appears directly in the quantum propagator.

### Classical Mechanics As An Approxiamation

We now return to path integral:

$$
K = \int \mathcal{D}x(t) \, e^{iS[x]/\hbar}
$$

Consider what happens when the action is much larger than Planck's constant:

$$
S \gg \hbar
$$

The phase 

$$
\frac{S}{\hbar}
$$

becomes very sensitive to small changes in the trajectory. This means that nearby paths can have very different phases. 

When we add their complex amplitudes, they tend to cancel through destructive interference.

However, something special happens near a stationary-action trajectory. Consider a small variation around a classical path:

$$
x(t) = x_{cl}(t) + \eta(t)
$$

where,

$$
\eta(t_a)=\eta(t_b)=0
$$

We can expand the action:

$$
S[x] = S[x_{cl}] + \delta S + \frac{1}{2}\delta^2S + ...
$$

Since the classical path satisfies the principle of stationary action,

$$
\delta S = 0
$$

Therefore,

$$
S[x] \approx S[x_{cl}] + \frac{1}{2}\delta^2S
$$

The first-order change vanishes. 

Consequently, nearby paths have relatively slowly changing phases compared with generic paths. Their contributions reinforce one another more effectively.

So classical mechanics emerges as an approximation to quantum mechanics when the relevant actions are large compared with $\hbar$.


### Connection To The Schrödinger Equation

Schrodinger's equation and Feynman's path integral are mathematically equivalent formulation of non-relativistic quantum mechanics.

In quantum mechanics, the state of a particle is represented by a state vector:

$$
| \psi(t) \rangle
$$

This is an abstract vector in a Hilbert space. 

If we want to know the probability amplitude of finding the particle at position $x$, we project the state onto the position eigenstate $|x\rangle$.

This gives the wavefunction:

$$
\psi(x, t) = \langle x | \psi(t) \rangle
$$

- $|\psi(t)\rangle$ is the abstract quantum state.
- $|x\rangle$ is a position eigenstate.
- $\langle x|$ is its corresponding bra.
- $\psi(x,t)$ is the wavefunction in position representation.

The probability density of finding the particle near position $x$ is

$$
\rho(x, t) = |\psi(x, t)|^2
$$

For a normalized state,

$$
\int_{-\infin}^{+\infin} |\psi(x, t)|^2 dx = 1
$$

Suppose we know the state at time $t_a$:

$$
|\psi(t_a)\rangle
$$

We want to determine the state at a later time $t_b$.

Quantum mechanics tells us that time evolution is governed by the Hamiltonian operator $\hat H$. The Hamiltonian represents the total energy of the system. 

For a non-relativistic particle moving in one dimension,

$$
\hat{H} = \frac{\hat{p}^2}{2m} + V(\hat{x}, t)
$$

where:
- $\hat p$ is the momentum operator.
- $\hat x$ is the position operator.
- $m$ is the particle's mass.
- $V$ is the potential energy.

In position representation, the momentum operator is

$$
\hat{p} = - i \hbar \frac{\partial}{\partial x}
$$

Therefore,

$$
\hat{H} = - \frac{\hbar^2}{2m} \frac{\partial^2}{\partial x^2} + V(x, t)
$$

The time-dependent Schrödinger equation is

$$
i \hbar \frac{\partial}{\partial t} |\psi(t)\rangle = \hat{H}|\psi(t)\rangle
$$

This is a differential equation describing how the quantum state changes with time.

Let's first assume that the Hamiltonian does not explicitly depend on time. We can rearrange:

$$
\frac{\partial}{\partial t} |\psi(t)\rangle = - \frac{i}{\hbar} \hat{H} |\psi(t)\rangle
$$

This resembles an ordinary differential equation:

$$
\frac{dy}{dt} = ay
$$

with solution,

$$
y(t) = e^{at}y(0)
$$

The solution to the Schrödinger equation is

$$
|\psi(t_b)\rangle = e^{-\frac{i}{\hbar} \hat{H}(t_b - t_a)} |\psi(t_a)\rangle
$$

Define the time-evolution operator:

$$
\hat{U}(t_b, t_a) = e^{-\frac{i}{\hbar} \hat{H}(t_b - t_a)}
$$

Then,

$$
|\psi(t_b)\rangle = \hat{U}(t_b, t_a) |\psi(t_a)\rangle
$$

The evolution operator tells us how to transform a quantum state at one time into its state at another time.

**The Propagator**

We know that

$$
|\psi(t_b)\rangle = \hat{U}(t_b, t_a) |\psi(t_a)\rangle
$$

Recall:

$$
\psi(x_b, t_b) = \langle x_b | \psi(t_b) \rangle
$$

Substitute the evolution equation:

$$
\psi(x_b, t_b) = \langle x_b | \hat{U}(t_b, t_a) |\psi(t_a)\rangle
$$

The position eigenstates form a complete basis. This means that any quantum state can be expanded in terms of position eigenstates.

Mathematically,

$$
\hat{I} = \int_{-\infin}^{+\infin} | x_a \rangle \langle x_a| dx_a
$$

Here, $\hat I$ is the identity operator. This works because:

The wavefunction is

$$
| \psi(t_a) \rangle = \int_{-\infin}^{+\infin} |x_a\rangle \langle x_a | \psi(t_a) \rangle dx_a
$$

Since

$$
\langle x_a | \psi(t_a) \rangle = \psi(x_a, t_a)
$$

we obtain

$$
| \psi(t_a) \rangle = \int_{-\infin}^{+\infin} |x_a\rangle \psi(x_a, t_a) dx_a
$$

This simply expresses the quantum state as a continuous superposition of position eigenstates.

Returning to our earlier equation,

$$
\psi(x_b, t_b) = \langle x_b | \hat{U}(t_b, t_a) |\psi(t_a)\rangle
$$

Insert the identity operator:

$$
\psi(x_b, t_b) = \langle x_b | \hat{U}(t_b, t_a) \left[ \int |x_a \rangle \langle x_a| dx_a \right]|\psi(t_a)\rangle
$$

Move the integral outside:

$$
\psi(x_b, t_b) = \int \langle x_b | \hat{U}(t_b, t_a) | x_a \rangle \langle x_a | \psi(t_a) \rangle dx_a
$$

$$
\psi(x_b, t_b) = \int \langle x_b | \hat{U}(t_b, t_a) | x_a \rangle \psi(x_a, t_a) dx_a
$$

Now define

$$
K(x_b, t_b; x_a, t_a) = \langle x_b | \hat{U}(t_b, t_a) | x_a \rangle
$$

This quantity is called the propagator.

Therefore,

$$
\boxed{
\psi(x_b,t_b)
=
\int_{-\infty}^{\infty}
K(x_b,t_b;x_a,t_a)
\psi(x_a,t_a)\,dx_a
}
$$

This is the first major result of our derivation. The propagator is the probability amplitude for a particle initially localized at $x_a$ at time $t_a$ to be found at $x_b$ at time $t_b$.

We now have the propagator:

$$
K(x_b,t_b;x_a,t_a) = \langle x_b | \hat{U}(t_b, t_a) | x_a \rangle
$$

And for a time-independent Hamiltonian,

$$
\hat{U}(t_b, t_a) = e^{-\frac{i}{\hbar} \hat{H}T}
$$

where,

$$
T = t_b - t_a
$$

Our goal is to express this operator in a way that introduces integrations over intermediate positions.

The idea is simple: instead of evolving the particle directly from $t_a$ to $t_b$, we divide its evolution into many small time steps.

Let 

$$
\epsilon = \frac{T}{N}
$$

where $N$ is the number of time intervals.

Then the time points are

$$
t_j = t_a + j \epsilon
$$

for $j = 0,1,...,N$. Consequently,

$$
t_0 = t_a, \qquad t_N = t_b
$$

The total evolution can be written as

$$

\hat{U}(t_b, t_a) = \underbrace{
\hat{U}(\epsilon) \hat{U}(\epsilon) ... \hat{U}(\epsilon) 
}_{N\text{ times}}
$$

$$
\hat{U}(t_b, t_a) = \left[ \hat{U}(\epsilon) \right]^N
$$

$$
\hat{U}(t_b, t_a) = \left( e^{-\frac{i}{\hbar} \hat{H} \epsilon} \right)^N
$$

We know that

$$
K = \langle x_b | \hat{U}(t_b, t_a) | x_a \rangle
$$

$$
K = \langle x_b | \left[ \hat{U}(\epsilon) \right]^N | x_a \rangle
$$

For simplicity, let's first consider just two time intervals:

$$
K = \langle x_2 | \hat{U}(\epsilon) \hat{U}(\epsilon) | x_0 \rangle
$$

We insert the identity operator between the two evolution operators:

$$
I = \int dx_1 |x_1\rangle \langle x_1|
$$

Then,

$$
K = \int dx_1 \langle x_2 | \hat{U}(\epsilon) |x_1\rangle \langle x_1| \hat{U}(\epsilon) | x_0 \rangle
$$

For $N$ time intervals, this becomes

$$
K = \int dx_1 dx_2 ... dx_{N-1} \prod_{j=0}^{j=N-1} \langle x_{j+1} | \hat{U}(\epsilon) | x_j \rangle
$$

where $x_0 = x_a$ and $x_N = x_b$.

This equation tells us that the total transition amplitude is obtained by:

- Considering every possible sequence of intermediate positions.
- Calculating the amplitude for each small transition.
- Multiplying the amplitudes along each sequence.
- Adding the results over all intermediate positions.

**Evaluate the short-time propagator**

We need to calculate:

$$
\langle x_{j+1} | \hat{U}(\epsilon) | x_j \rangle
$$

This is the amplitude for the particle to move from $x_j$ to $x_{j+1}$ during a very small time interval $\epsilon$.

Recall the Hamiltonian:

$$
\hat H=\hat T+\hat V
$$

where

$$
\hat T=\frac{\hat p^2}{2m}
$$

and

$$
\hat V=V(\hat x)
$$

Therefore,

$$
e^{-\frac{i}{\hbar}\hat H\epsilon}
=
e^{-\frac{i}{\hbar}(\hat T+\hat V)\epsilon}
$$

There is a mathematical difficulty here.

The kinetic and potential energy operators generally do not commute:

$$
[\hat T,\hat V]\neq 0
$$

The reason is that the kinetic energy operator contains derivatives, while the potential energy operator multiplies the wavefunction by a position-dependent function.

**Trotter Product Formula** 

However, for sufficiently small $\epsilon$, the Trotter product formula gives

$$
e^{-\frac{i}{\hbar}(\hat T+\hat V)\epsilon}
=
e^{-\frac{i}{\hbar}\hat T\epsilon}
e^{-\frac{i}{\hbar}\hat V\epsilon}
+
\frac{\epsilon^2}{2\hbar^2}[\hat T,\hat V]
+O(\epsilon^3)
$$

Because

$$
e^A=1+A+\frac{A^2}{2!}+\frac{A^3}{3!}+\cdots
$$

For $(A+B)$ the right-hand side becomes

$$
e^{A+B}=1+(A+B)+\frac12(A+B)^2+O(\epsilon^3).
$$

Now consider the product of the two exponentials:
$$
e^Ae^B.
$$

Expand each exponential separately:

$$
e^A=1+A+\frac{A^2}{2}+O(\epsilon^3),
$$

$$
e^B=1+B+\frac{B^2}{2}+O(\epsilon^3).
$$

Multiplying,

$$
e^Ae^B=
\left(1+A+\frac{A^2}{2}\right)
\left(1+B+\frac{B^2}{2}\right)+O(\epsilon^3).
$$

Keeping terms up to second order,

$$
e^Ae^B=
1+A+B+\frac{A^2}{2}+AB+\frac{B^2}{2}+O(\epsilon^3).
$$

We have:

Combined exponential

$$
e^{A+B}=1+A+B+\frac{A^2+AB+BA+B^2}{2}+O(\epsilon^3)
$$


Product of exponentials

$$
e^Ae^B=1+A+B+\frac{A^2+2AB+B^2}{2}+O(\epsilon^3)
$$


Subtracting,

$$
e^{A+B}-e^Ae^B
=\frac12(BA-AB)+O(\epsilon^3).
$$

Since

$$
[A,B]=AB-BA,
$$

we obtain

$$
\boxed{e^{A+B}=e^Ae^B-\frac12[A,B]+O(\epsilon^3)}
$$

Now substitute our definitions of $A$ and $B$:

$$
[A,B]=\left(-\frac{i\epsilon}{\hbar}\right)^2[\hat T,\hat V]
=-\frac{\epsilon^2}{\hbar^2}[\hat T,\hat V].
$$

Hence,

$$
\boxed{
e^{-\frac{i}{\hbar}(\hat T+\hat V)\epsilon}
=
e^{-\frac{i}{\hbar}\hat T\epsilon}
e^{-\frac{i}{\hbar}\hat V\epsilon}
+
\frac{\epsilon^2}{2\hbar^2}[\hat T,\hat V]
+O(\epsilon^3)
}
$$

This establishes the approximation: the difference between the two sides begins at order $\epsilon^2 \delta$.

The approximation is sufficient upto first order because we will eventually take the limit $\epsilon \rightarrow 0$.

Thus,

$$
\langle x_{j+1} | e^{- \frac{i}{\hbar} \hat{H} \epsilon} | x_j \rangle
$$

$$
\approx \langle x_{j+1} | e^{- \frac{i}{\hbar} \hat{T} \epsilon}  e^{- \frac{i}{\hbar} \hat{V} \epsilon} | x_j \rangle
$$

Since position eigenstates are eigenstates of the potential energy operator,

$$
\hat{V} | x_j \rangle = V(x_j) | x_j \rangle
$$

we obtain

$$
 e^{- \frac{i}{\hbar} \hat{V} \epsilon} | x_j \rangle =  e^{- \frac{i}{\hbar} V(x_j) \epsilon} | x_j \rangle
$$

Therefore,

$$
\begin{aligned}
&\langle x_{j+1}|
e^{-\frac{i}{\hbar}\hat H\epsilon}
|x_j\rangle\\
&\approx
e^{-\frac{i}{\hbar}V(x_j)\epsilon}
\langle x_{j+1}|
e^{-\frac{i}{\hbar}\hat T\epsilon}
|x_j\rangle
\end{aligned}
$$

We have reduced the problem to calculating the kinetic-energy contribution.

**Introduce momentum eigenstates**

We can express any state in the momentum basis:

$$
| \psi(x) \rangle = \int_{-\infin}^{+\infin} \phi(p) | p \rangle \, dp
$$

where,

$$
\phi(p) = \langle p | \psi \rangle
$$

is the momentum-space wavefunction.

Therefore, the momentum completeness relation is

$$
\hat{I} = \int_{-\infin}^{+\infin} | p \rangle \langle p | \, dp
$$

This is correct under the conventional normalization

$$
\langle p | p' \rangle = \delta(p-p')
$$


A momentum eigenstate satisfies

$$
\hat{p} | p \rangle = p | p \rangle
$$

In the position representation, the momentum operator is

$$
\hat{p} = - i \hbar \frac{d}{dx}
$$

Now multiply the eigenvalue equation by $\langle x|$:

$$\langle x | \hat{p} | p \rangle = p \langle x | p \rangle
$$

Define

$$
\psi_P(x) = \langle x | p \rangle
$$

Then

$$
- i \hbar \frac{d}{dx} \psi_P(x) = p \psi_P(x)
$$

$$
\frac{d}{dx} \psi_P(x) = - \frac{p}{i \hbar} \psi_P(x)
$$

Its solution is

$$
\psi_P(x) = C e^{ipx/\hbar}
$$

Therefore,

$$
\langle x | p \rangle = C e^{ipx/\hbar}
$$

We use the momentum eigenstate normalization:

$$
\langle p | p' \rangle = \delta(p - p')
$$

Insert the position-space completeness relation:

$$
\hat{I} = \int_{-\infin}^{+\infin} | x \rangle \langle x | dx
$$

Then

$$
\langle p | p' \rangle = \int_{-\infin}^{+\infin} \langle p | x \rangle \langle x | p' \rangle dx
$$

We know,

$$
\langle p | x \rangle = C^* e^{-ipx/\hbar}
$$

Therefore,

$$
\langle p | p' \rangle = |C|^2 \int_{-\infin}^{+\infin} e^{i(p'-p)x/\hbar} \, dx
$$

Now use the Fourier integral identity

$$
\int_{-\infty}^{\infty} e^{ikx} \, dx = 2 \pi \delta(k)
$$

Thus,

$$
\int_{-\infin}^{+\infin} e^{i(p'-p)x/\hbar} \, dx =  2 \pi \hbar \delta(p'-p) 
$$

So,

$$
\langle p|p'\rangle
=|C|^2 2\pi\hbar\delta(p'-p)
$$

To satisfy the normalization condition, we require

$$
|C|^2 2\pi\hbar = 1 \implies  |C| = \frac{1}{\sqrt{2\pi\hbar}}
$$

Therefore,

$$
\boxed{
\langle x | p \rangle = \frac{1}{\sqrt{2 \pi \hbar}} e^{ipx/\hbar}
}
$$

Suppose you have an expression involving a quantum state and want to insert the identity operator:

$$
| \psi \rangle = \hat{I} | \psi \rangle
$$

$$
| \psi \rangle = \int_{-\infin}^{+\infin} | p \rangle \langle p | \psi \rangle dp
$$

This becomes

$$
| \psi(x) \rangle = \int_{-\infin}^{+\infin} \phi(p) | p \rangle \, dp
$$

where,

$$
\phi(p) = \langle p | \psi \rangle
$$

Now,

$$
\psi(x) = \langle x | \psi(x) \rangle = \int_{-\infin}^{+\infin} \langle x | p \rangle \langle p | \psi \rangle dp
$$

Finally,

$$
\psi(x) = \frac{1}{\sqrt{2 \pi \hbar}} \int_{-\infin}^{+\infin} e^{ipx/\hbar}  \phi(p) \, dp
$$

The inverse transform is

$$
\phi(p) = \frac{1}{\sqrt{2 \pi \hbar}} \int_{-\infin}^{+\infin} e^{-ipx/\hbar}  \psi(x) \, dx
$$

So the position and momentum wavefunctions are related by a Fourier transform.

Now we know,

$$
\langle x | p \rangle = \frac{1}{\sqrt{2 \pi \hbar}} e^{ipx/\hbar}
$$

Now insert this identity:

$$
\langle x_{j+1} | e^{-\frac{i}{\hbar} \hat{T} \epsilon} | x_j \rangle
$$

$$
= \int_{-\infin}^{+\infin} dp \, \langle x_{j+1} |  e^{-\frac{i}{\hbar} \hat{T} \epsilon} | p \rangle \langle p | x_j \rangle
$$

Since momentum eigenstates are eigenstates of $\hat T$,

$$
e^{-\frac{i}{\hbar}\hat T\epsilon}|p\rangle
=
e^{-\frac{i}{\hbar}\frac{p^2}{2m}\epsilon}|p\rangle
$$

Thus,

$$
\begin{aligned}
&\langle x_{j+1}|
e^{-\frac{i}{\hbar}\hat T\epsilon}
|x_j\rangle\\
&=
\frac{1}{2\pi\hbar}
\int_{-\infty}^{\infty}dp\,
e^{\frac{ip(x_{j+1}-x_j)}{\hbar}}
e^{-\frac{ip^2\epsilon}{2m\hbar}}
\end{aligned}
$$

Combining the exponentials,

$$
\boxed{
\langle x_{j+1}|
e^{-\frac{i}{\hbar}\hat T\epsilon}
|x_j\rangle
=
\frac{1}{2\pi\hbar}
\int_{-\infty}^{\infty}dp\,
e^{\frac{i}{\hbar}
\left[
p(x_{j+1}-x_j)-\frac{p^2\epsilon}{2m}
\right]}
}
$$

This is a Gaussian integral over momentum.

Define

$$
\Delta x_j = x_{j+1} - x_j
$$

Then the exponent contains

$$
p \Delta x_j - \frac{p^2 \epsilon}{2m}
$$

Complete the square:

$$
p \Delta x_j - \frac{p^2 \epsilon}{2m}
$$

$$
= - \frac{\epsilon}{2m} \left(p^2 - \frac{2m p \Delta x_j}{\epsilon} + (\frac{m \Delta x_j}{\epsilon})^2 - (\frac{m \Delta x_j}{\epsilon})^2 \right)
$$

$$
 = - \frac{\epsilon}{2m}(p - \frac{m \Delta x_j}{\epsilon})^2 + \frac{m(\Delta x_j)^2}{2 \epsilon}
$$

Using the standard gaussian integral,

$$
\int_{-\infin}^{+\infin} e^{-x^2} dx = \sqrt{\pi}
$$

We get,

$$
\langle x_{j+1}|
e^{-\frac{i}{\hbar}\hat T\epsilon}
|x_j\rangle
=
\frac{1}{2\pi\hbar}
\int_{-\infty}^{\infty}dp\,
e^{\frac{i}{\hbar}
\left[
p(x_{j+1}-x_j)-\frac{p^2\epsilon}{2m}
\right]}
$$

$$
= \sqrt{\frac{m}{2 \pi i \hbar \epsilon}} \exp{\left[ \frac{im (\Delta x_j)^2}{2 \hbar \epsilon} \right]}
$$

Consequently, the short-time propagator becomes

$$
\langle x_{j+1}| e^{-\frac{i}{\hbar}\hat H \epsilon} |x_j\rangle \approx \sqrt{\frac{m}{2 \pi i \hbar \epsilon}} \exp{\left[ \frac{i}{\hbar} \left( \frac{m (\Delta x_j)^2}{2 \epsilon} - V(x_j) \epsilon \right) \right]}
$$

$$
\langle x_{j+1}| e^{-\frac{i}{\hbar}\hat H \epsilon} |x_j\rangle \approx \sqrt{\frac{m}{2 \pi i \hbar \epsilon}} e^{\frac{i}{\hbar} L_j \epsilon}
$$

Recall that the complete propagator is

$$
K = \int dx_1 ... dx_{N-1} \prod_{j=0}^{j=N-1} \langle x_{j+1} | \hat{U}(\epsilon) | x_j \rangle
$$

$$
= \int dx_1 ... dx_{N-1} \prod_{j=0}^{j=N-1} \sqrt{\frac{m}{2 \pi i \hbar \epsilon}} e^{\frac{i}{\hbar} L_j \epsilon}
$$

$$
= \left(\frac{m}{2 \pi i \hbar \epsilon} \right)^{N/2} \int dx_1 ... dx_{N-1} \prod_{j=0}^{j=N-1} e^{\frac{i}{\hbar} L_j \epsilon}
$$

$$
= \left(\frac{m}{2 \pi i \hbar \epsilon} \right)^{N/2} \int dx_1 ... dx_{N-1} e^{\frac{i}{\hbar}  \sum _{j=0}^{j=N-1} \epsilon L_j}
$$

Since,

$$
\sum _{j=0}^{j=N-1} \epsilon L_j \to \int_{t_a}^{t_b} L(x, \dot{x}, t) \, dt = S[x(t)]
$$

So taking the limit, we get

$$
= \lim_{N \to \infin} \left(\frac{m}{2 \pi i \hbar \epsilon} \right)^{N/2} \int dx_1 ... dx_{N-1} e^{\frac{i}{\hbar} S[x(t)]}
$$

In the continuum limit, integrating over all these intermediate positions becomes functional integration over all possible paths. We introduce the notation

$$
\mathcal{D}x(t)
$$

to represent this integration, including its normalization measure.

Our final expression is

$$
\boxed{
K(x_b,t_b;x_a,t_a)
=
\int_{x(t_a)=x_a}^{x(t_b)=x_b}
\mathcal{D}x(t)\,
e^{\frac{i}{\hbar}S[x(t)]}
}
$$

This is Feynman's path-integral formulation. We have derived it from the time-evolution operator of ordinary quantum mechanics.

