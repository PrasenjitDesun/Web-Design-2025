const images = [
  {
    url: 'https://plus.unsplash.com/premium_photo-1666863909125-3a01f038e71f?q=80&w=1986&auto=format&fit=crop',
    caption: 'Beautiful Mountain Landscape',
  },
  {
    url: 'https://plus.unsplash.com/premium_photo-1690576837108-3c8343a1fc83?q=80&w=2070&auto=format&fit=crop',
    caption: 'Ocean Sunset View',
  },
  {
    url: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=2041&auto=format&fit=crop',
    caption: 'Autumn Forest Path',
  },
  {
    url: 'https://plus.unsplash.com/premium_photo-1690576837108-3c8343a1fc83?q=80&w=2070&auto=format&fit=crop',
    caption: 'Urban City Skyline',
  }
];

const sliderContainer = document.getElementById('sliderContainer');

images.forEach(item => {
  const div = document.createElement('div');
  div.classList.add('slide');

  const img = document.createElement('img');
  img.src = item.url;
  img.alt = item.caption;

  div.appendChild(img);
  sliderContainer.appendChild(div);
});

const prevButton = document.getElementById('prevButton');
const nextButton = document.getElementById('nextButton');

let currentIndex = 0;
const slideWidth = 700; // matches CSS width

function updateSlider() {
  sliderContainer.scrollTo({
    left: currentIndex * (slideWidth + 32),
    behavior: 'smooth'
  });
}

nextButton.addEventListener('click', () => {
  if (currentIndex < images.length - 1) {
    currentIndex++;
  } else {
    currentIndex = 0;
  }
  updateSlider();
});

prevButton.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex--;
  } else {
    currentIndex = images.length - 1;
  }
  updateSlider();
});
