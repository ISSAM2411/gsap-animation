gsap.registerPlugin(ScrollTrigger);

 gsap.to(".logo-cse",{
     duration:2,
     x:200,
     
     scrollTrigger:{
        trigger:".logo-cse",
        //start:500,
        start:"top center" //ki yl7e9 top tea logo lcenter tea viewport(screen teana) tsra  
     },
     onComplete: () => {
         console.log("finishedddd")
       },
  }
 )