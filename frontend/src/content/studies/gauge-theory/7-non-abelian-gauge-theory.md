### Lie Group

A group is a collection of transformations with four properties:

- Combining two transformations gives another transformation in the group.
- There is an identity transformation.
- Every transformation has an inverse.
- Combining transformations is associative.

A Lie group is simply a group whose elements depend smoothly on continuous parameters.

**Why is $U(1)$ Abelian?**

Consider $U(1)$. It's elements are complex phases:

$$
U = e^{i\alpha}
$$

Combining two transformations simply adds their angles:

$$
e^{i\alpha} e^{i\beta} = e^{i(\alpha+\beta)}
$$

Since ordinary numbers commute, $e^{i\alpha}e^{i\beta}=e^{i\beta}e^{i\alpha}$. Thus $U(1)$ is Abelian.

**Non-Abelian**

For a non-Abelian example, consider the group $SU(N)$, defined as the set of $N\times N$ complex matrices $U$ satisfying

$$
U^\dagger U=I,\qquad \det U=1.
$$

The first condition says that $U$ is unitary; the second restricts its determinant to one.
For $SU(N)$, multiplication is matrix multiplication. In general,

$$
U_1 U_2 \ne U_2 U_1.
$$

That is the essential difference: matrix transformations need not commute.


### Understanding $SU(1)$ and $SU(2)$

As we know, $U(1)$ describes transformations involving one complex phase.

Consider a two-component field:

$$
\psi(x)=
\begin{pmatrix}
\psi_1(x)\\
\psi_2(x)
\end{pmatrix}.
$$

Instead of multiplying both components by the same complex phase, we can transform them using a matrix:

$$
\psi'(x) = U \psi(x)
$$

For example:

$$
\begin{pmatrix}
\psi'_1\\
\psi'_2
\end{pmatrix}
=
\begin{pmatrix}
a&b\\
c&d
\end{pmatrix}
\begin{pmatrix}
\psi_1\\
\psi_2
\end{pmatrix}.
$$

We now have transformations that mix internal components.

We want to restrict these matrices so that they preserve the total magnitude of the field:

$$
\psi^\dagger\psi
=
|\psi_1|^2+|\psi_2|^2.
$$

We require:

$$
U^\dagger U=I.
$$

A matrix satisfying this condition is called unitary. This preserves the magnitude:

$$
\psi'^\dagger \psi' = (U \psi)^\dagger (U \psi) = \psi^\dagger U^\dagger U \psi = \psi^\dagger \psi
$$

So unitarity preserves the norm of the field.

We impose one more condition:

$$
\det U=1
$$

The set of matrices satisfying both conditions is called $SU(N)$:

$$
\boxed{SU(N)=
\{U\mid U^\dagger U=I,\ \det U=1\}.}
$$

$S$ means special (determinant one), $U$ means unitary and $N$ is dimension of matrices. 