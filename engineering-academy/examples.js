/* Extended worked examples with explicit inputs, calculations and interpretation. */
window.EA_EXAMPLE_STEPS={
 eigenvalues:{
  given:[['Transformation matrix A','[[2,1],[1,2]]'],['Candidate vectors','[1,1]ᵀ, [1,−1]ᵀ and [1,0]ᵀ'],['Separate oscillator','m = 10 kg; k = 1,000 N/m']],
  steps:[
   ['Test the first direction','Use row-by-column multiplication. The resulting two components must change by the same factor if the direction is an eigenvector.','A[1,1]ᵀ = [2×1+1×1, 1×1+2×1]ᵀ = [3,3]ᵀ','Since [3,3]ᵀ = 3[1,1]ᵀ, the first direction is an eigenvector and its eigenvalue is 3.'],
   ['Test the second direction','Repeat with a vector whose components point in opposite directions.','A[1,−1]ᵀ = [2−1, 1−2]ᵀ = [1,−1]ᵀ','The vector is unchanged, so the scale factor (eigenvalue) is 1.'],
   ['Compare with an ordinary direction','It is important that not every vector meets the eigenvector condition.','A[1,0]ᵀ = [2,1]ᵀ','The transformed vector has a nonzero second component while the original does not. No scalar multiplier can produce it, so it is not an eigenvector.'],
   ['Connect the mathematics to a vibrating structure','For a separate simple undamped mass–spring system, one displacement coordinate is enough. Here stiffness k and mass m replace the matrix coefficients of a multi-coordinate structure. For nonzero motion, cancel the mode component φ.','kφ = ω²mφ → ω² = k/m = 1,000/10 = 100 s⁻²','The structural eigenvalue ω² is a squared angular frequency; it is not yet a frequency in cycles per second.'],
   ['Convert to hertz and period','Take the square root to obtain angular frequency, then divide by 2π radians per cycle. The inverse of frequency tells us how long a cycle lasts.','ω = √100 = 10 rad/s\nf = ω/(2π) = 1.59 Hz\nT = 1/f = 0.628 s','If an applied load repeats close to 1.59 times per second, investigate resonance with a forced-response analysis. This calculation alone does not determine the operating vibration amplitude.']
  ]
 },
 numerical:{
  given:[['Closed-form reference stress','30.000 MPa'],['Coarse mesh (h)','29.700 MPa'],['Refined mesh (h/2)','29.925 MPa']],
  steps:[
   ['Choose a matching reference','Use a simple theoretical solution this benchmark is meant to reproduce. All stresses must be the same component at the same physical station and use the same units.','Qref = 30.000 MPa; Qcoarse = 29.700 MPa','The reference is exact for its idealised equations, not automatically for a real component.'],
   ['Calculate signed and percentage error','Subtract the reference from the approximation. A negative signed result means the model predicts a smaller value. Use the magnitude for percentage error.','e = 29.700 − 30.000 = −0.300 MPa\nPercentage error = (0.300/30.000) × 100 = 1.00%','Notice that the percentage is normalised by the reference rather than the predicted stress.'],
   ['Reduce mesh spacing and repeat','Keep geometry, loading, material, element type and extraction location unchanged. Only mesh size changes in this example.','efine = 29.925 − 30.000 = −0.075 MPa\nPercentage error = (0.075/30.000) × 100 = 0.25%','The numerical stress has moved closer to the same reference.'],
   ['Estimate the convergence order','The mesh is twice as fine and the error magnitude is four times smaller. If the error law |e|≈Chᵖ applies, use logarithms to calculate p.','|ecoarse|/|efine| = 0.300/0.075 = 4\np = ln(4)/ln(2) = 2','This suggests second-order convergence for the observed quantity in this teaching case. Further meshes and independent checks are needed.']
  ]
 },
 matrices:{
  given:[['Matrix A','[[2,1],[1,3]]'],['Matrix B','[[1,4],[2,1]]'],['Goal','Find C = AB']],
  steps:[
   ['First confirm dimensions','A is 2×2 and B is 2×2. The inner dimensions match, so the product exists; its outer dimensions are 2×2.','(2×2)(2×2) → (2×2)','Each result entry is a dot product of a row of A and a column of B.'],
   ['Calculate the first row','Use the first row of A, [2,1], with each column of B.','C₁₁ = 2×1 + 1×2 = 4\nC₁₂ = 2×4 + 1×1 = 9','The first result row is [4,9].'],
   ['Calculate the second row','Use the second row of A, [1,3], with both columns of B.','C₂₁ = 1×1 + 3×2 = 7\nC₂₂ = 1×4 + 3×1 = 7','The second result row is [7,7].'],
   ['Assemble and interpret','Combine the four calculated entries in their original row and column positions.','C = [[4,9],[7,7]]','In the structural equation Ku=F, row-by-column multiplication similarly sums the contributions from all displacement components to each force component.']
  ]
 },
 gradients:{
  given:[['Temperature field','T(x,y)=20+2x²+3y²+2xy'],['Evaluation point','x=1 m, y=0.5 m'],['Conductivity','k=2 W/(m·K)']],
  steps:[
   ['Evaluate the local temperature','Substitute the two coordinates into the given temperature expression. Coefficients carry the necessary units.','T=20+2(1)²+3(0.5)²+2(1)(0.5)=23.75°C','This tells us the temperature at one point but not how it changes nearby.'],
   ['Find separate directional slopes','For the x derivative hold y fixed. For the y derivative hold x fixed.','∂T/∂x=4x+2y=5 K/m\n∂T/∂y=6y+2x=5 K/m','Moving a short distance along either positive axis increases temperature at the same local rate.'],
   ['Combine the slopes as a vector','Use Pythagoras and the angle from the x-axis.','∇T=(5,5) K/m\n|∇T|=√(5²+5²)=7.07 K/m\nθ=arctan(5/5)=45°','This vector identifies the direction of steepest local increase.'],
   ['Calculate conductive heat flux','Fourier’s law multiplies the gradient by negative conductivity because heat flows toward lower temperature.','q″=−k∇T=−2(5,5)=(−10,−10) W/m²','The heat flux is directed toward decreasing temperature, opposite the gradient.']
  ]
 },
 beam:{
  given:[['Beam length','L=100 mm'],['Rectangular section','b=20 mm, h=10 mm'],['Young’s modulus','E=210,000 MPa'],['Tip force','F=100 N']],
  steps:[
   ['Find the geometry property','For this bending axis, the rectangular second moment of area is bh³/12. The extreme fibre lies half the depth from the neutral axis.','I=(20×10³)/12=1,666.67 mm⁴\nc=10/2=5 mm','Depth is cubed in the second moment, explaining why orientation matters.'],
   ['Calculate root bending moment and stress','A 100 N point force acts 100 mm from the fixed end. Use the nominal Euler–Bernoulli bending relation σ=Mc/I.','Mroot=100×100=10,000 N·mm\n|σroot|=10,000×5/1,666.67=30 MPa','Opposite outer faces have tension and compression; the result is nominal, not a local fixed-face peak.'],
   ['Calculate stress at an interior station','At x=50 mm from the root, only 50 mm remains between cut and force.','M(50)=100×(100−50)=5,000 N·mm\n|σ(50)|=5,000×5/1,666.67=15 MPa','The nominal stress decreases linearly toward the free end.'],
   ['Calculate tip displacement','Substitute consistent N and mm units into the closed-form deflection solution for the ideal cantilever.','δtip=FL³/(3EI)\n=100×100³/(3×210,000×1,666.67)\n≈0.095238 mm','Compare displacement and the longitudinal stress distribution at fixed locations with the numerical model, rather than a potentially singular root maximum.']
  ]
 }
};
