// const imgs = document.getElementsByClassName("surati");
// for (let index = 0; index < imgs.length; index++) {
    
//     // console.log(imgs[index]);

//     imgs[index].addEventListener("click",function() {
//         console.log(imgs[index]);
//         document.getElementById("charcho").style.display = "block";
//         let src =  imgs[index].src;
//         let imgtag = document.createElement("img");
//         imgtag.setAttribute("src", src);
//         document.getElementById("charcho").appendChild(imgtag);





//     })
    
// }


// document.getElementById("header").addEventListener("click",function() {
       

// document.getElementById("charcho").style.display = "none";



// })


 // სტილისთვის
    


// ყველა სურათის ამოღება
const images = document.querySelectorAll('.surati');
// ჩარჩო შევქმნათ და ჩავსვათ მეინში
    const charcho = document.createElement('div');
    charcho.setAttribute("id", "charcho");

// თითო სურათზე click event
images.forEach(img => {
  img.addEventListener('click', e => {
    e.stopPropagation(); // რომ click ზევით არ ავიდეს
    

    
    
    
    // გაწმენდა და ახალი სურათის ჩასმა
    charcho.innerHTML = '';
    const bigImg = document.createElement('img');
    bigImg.src = img.src;
    bigImg.classList.add('big-surati'); // სტილისთვის
    charcho.appendChild(bigImg);

    charcho.style.display = 'flex';
    document.getElementById("main").appendChild(charcho);
    document.getElementById("change").style.display = 'none';

  });
});

// ეკრანზე click → სურათის გაქრობა
document.addEventListener('click', e => {
  if (charcho.contains(e.target)) {
    charcho.innerHTML = '';
    charcho.style.display = 'none';
    document.getElementById("change").style.display = 'block';
  }
});

document.getElementById("header").addEventListener('click', e => {

    document.getElementById("charcho").style.display = 'none';
    document.getElementById("change").style.display = 'block';


});