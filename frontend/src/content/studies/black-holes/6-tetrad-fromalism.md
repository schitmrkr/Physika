### The Tetrad Representation

We set up at each point of spacetime a basis of four contravariant vectors.

$$
e_{(a)}^i \space \space (a=1,2,3,4)
$$

where enclosure in parentheses distinguishes the tetrad indices from the tensor indices (which are not enclosed). 

We reserve earlier letters $(a, b,..)$ for tetrad indices and the latter leter $(i,j,..)$ for the tensor indices. The associated covariant vectors are:

$$
e_{(a)i} = g_{ik} e_{(a)}^k
$$

Also we define the inverse such that,

$$
e_{(a)}^i e^{(b)}_i = \delta^{(b)}_{(a)}
$$

Further as a part of definition we also assume,

$$
e^i_{(a)} e_{(b)i} = \eta_{(a)(b)}
$$

where, $\eta_{(a)(b)}$ is a constant symmetric matrix.

But remember,

$$
e_{(b)i} = g_{ij} e^j_{(b)}
$$

Therefore,

$$
e^i_{(a)} e_{(b)i} = e^i_{(a)} g_{ij} e_{(b)}^j
$$

So we can write,

$$
\eta_{(a)(b)} = g_{ij} e^i_{(a)} e_{(b)}^j
$$


If we choose the tetrad to be orthonormal then,

$$
\eta_{(a)(b)} = \begin{pmatrix}
1 & 0 & 0 & 0 \\
0 & -1 & 0 & 0 \\
0 & 0 & -1 & 0 \\
0 & 0 & 0 & -1 
\end{pmatrix}
$$

So tetrad behaves locally like a Minkowski frame.

We do not assume that the basis vectors $e_{(a)}^i$ are orthonormal where $\eta_{(a)(b)}$ represents a diagonal matrix with diagonal elements, $+1$, $-1$, $-1$, $-1$. 

In general $\eta_{(a)(b)}$ is allowed to be the function of the manifold but for present we proceed on the assumption that they are constant.

Let $\eta^{(a)(b)}$ be inverse of matrix $[\eta_{(a)(b)}]$; then

$$
\eta^{(a)(b)} \eta_{(b)(c)} = \delta^{(a)}_{(c)}
$$

As a consequence of the various definition,

$$
\eta_{(a)(b)} e^{(a)}_i = e_{(b)i}, \qquad \eta^{(a)(b)} e_{(a)i} = e^{(b)}_i ;
$$

and most importantly

$$
e_{(a)i} e^{(a)}_j = g_{ij}
$$

Given any vector or tensor field, we project it onto tetrad frame to obtain its tetrad components. Thus,

$$
A_{(a)} = e_{(a)j} A^j = e_{(a)}^j A_j
$$

$$
A^{(a)} = \eta^{(a)(b)} A_{(b)} = e^{(a)}_j A^j = e^{(a)j} A_j
$$

$$
A^i = e_{(a)}^i A^{(a)} = e^{(a)i} A_{(a)}
$$

more generally,

$$
T_{(a)(b)} = e^i_{(a)} e^j_{(b)} T_{ij} = e^i_{(a)} T_{i(b)}
$$

$$
T_{ij} = e^{(a)}_i e^{(b)}_j T_{(a)(b)} =  e^{(a)}_i  T_{(a) j}
$$
