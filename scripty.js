 
  const formulario = document.querySelector('.formulario'); 
  const mascara = document.querySelector('.mascara-formulario');  
 
  

    function MostarForm() { 
     console.log(formulario) 
    formulario.style.left = '50%'; 
    formulario.style.transform = 'translate(-50%,-30%)'; 
    mascara.style.visibility = 'visible';
}   

 function esconderForm () { 
    formulario.style.left = '-370px'; 
    formulario.style.transform = 'translate(0,0)'; 
    mascara.style.visibility = 'hidden';
 } 
 
  
 