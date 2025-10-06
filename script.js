
const carrusel = document.querySelector('#Carrusel');
const dispaly = document.querySelector('#displayCarrusel');
const left = document.querySelector('#left');
const rigth = document.querySelector('#rigth');

const img = ['/imagenes/leon1.jpeg', '/imagenes/leon2.jpeg', '/imagenes/leon3.jpg'];
let imgPosition = 0;
let side;
function showImage() {
    displayCarrusel.innerHTML = '';
    const imageCarrusel = document.createElement('img');
    imageCarrusel.src = img[imgPosition];
    imageCarrusel.alt = `Leon ${imgPosition + 1}`;
    (side) ? imageCarrusel.classList.add('slideIn') : imageCarrusel.classList.add('slideOut');
    displayCarrusel.appendChild(imageCarrusel);
}
rigth.addEventListener('click', () => {
    if (imgPosition < img.length - 1) {
        side = true;
         console.log(side)
        showImage(++imgPosition);
    }
    else imgPosition = 0;  side = false;

    showImage();
})

left.addEventListener('click', () => {
    if (imgPosition > 0) {
        side = false;
        console.log(side)
        showImage(--imgPosition);
    }
    else imgPosition = img.length - 1; side = true;

    showImage();
})


showImage();