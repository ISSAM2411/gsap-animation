gsap.to(".test",{
    x:400,
    duration:2,
    repeat:-1
})
gsap.set(".second",{
    background:"red",
})
gsap.to(".second",{
    background: " yellow",
    duration:3,
    y:400,
    repeat:-1,
    yoyo:true,
})

// from and from to ------------------------------------------
// from u dont have to inisialize but from to u have to
gsap.from(".third",{
    x: 200,
    duration:4,
    ease:"linear",
    repeat:-1,
    yoyo:true
})
gsap.fromTo(".fourth",{
    y: 100,
    x:-100,
    opacity:0,
},{
    opacity:1,
    y:400,
    x:400,
    duration:4,
    ease:"linear",
    borderRadius:0,
    repeat:-1,
    yoyo:true
});


/// controling tweens --------------------------------
let play = document.querySelector('.play');
let pause = document.querySelector('.pause');
let restart = document.querySelector('.restart');
let tween = gsap.to(".fivth",{
    x:500,
    duration:5,
    background:"teal"
});
play.addEventListener('click',()=> tween.play())
pause.addEventListener('click',()=> tween.pause())
restart.addEventListener('click',()=> tween.restart())

// timeline : dir animation mor animation tordonihonm
///=== exemple 01 ========
// var tl = gsap.timeline()
// tl.to(".box1",{
//     duration:4,
//     scale:0,
//     opacity:0,
//     delay:1,
// }).to(".box2",{
//    duration:2,
//    x:400,
// }).to(".box3",{
//     duration:2,
//    x:200,
//    y:100,
//    borderRadius:0,
//    rotate:360,
// })

//======= refactor
// var tl = gsap.timeline({
//     defaults:{
//         duration:1
//     }
// })
// tl.to(".box1",{
//     scale:0,
//     opacity:0,
//     delay:1,
// }).to(".box2",{
//    x:400,
// }).to(".box3",{
//    x:200,
//    y:100,
//    borderRadius:0,
//    rotate:360,
// })

//======| exemple 02 |==========================
var tl = gsap.timeline({
    defaults:{
                duration:1
            }
}).to("h1",{
    y:-100,
    color:"green",
}).to(".box1",{
    x:-100,
    background:"pink"
}).to(".box2",{
    x:150,
    background:"purple"
}).to(".box3",{
    x:-1,
    background:"pink"
})

gsap.to(".logo-cse",{
   duration:5,
   scale:0,
})
gsap.fromTo(".logo-cse",{
    scale:0,
    opacity:0,
  
 },{
    duration:2,
    scale:1,
    opacity:1,
    delay:1,
    x:700,
    onComplete: () => {
        console.log("finishedddd")
      },
 }
)