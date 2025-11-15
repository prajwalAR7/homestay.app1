// Basic client-only app: load sample listings, search, add host listing, local guide picks.

const sampleListings = [
  {
    id: 1,
    title: "Cozy Hillview Homestay",
    city: "Mysuru",
    price: 1800,
    desc: "Peaceful 2-BR homestay with terrace view",
    img: "images/homestay1.jpg"
  },
  {
    id: 2,
    title: "Riverside Guest House",
    city: "Bengaluru",
    price: 2200,
    desc: "Modern house near city center & cafes",
    img: "images/homestay2.jpg"
  },
  {
    id: 3,
    title: "Rustic Cottage",
    city: "Coorg",
    price: 3000,
    desc: "Nature view, ideal for couples and families",
    img: "images/homestay3.jpg"
  }
];

const localAttractions = [
  "Brindavan Gardens — Must see evening lights",
  "Local spice plantation tours",
  "Heritage walk of Old City",
  "Waterfall day trip (guides available)"
];

document.addEventListener('DOMContentLoaded', () => {
  const cards = document.getElementById('cards');
  const template = document.getElementById('cardTemplate');
  const searchInput = document.getElementById('searchInput');
  const searchBtn = document.getElementById('searchBtn');
  const hostForm = document.getElementById('hostForm');
  const hostMsg = document.getElementById('hostMsg');
  const localList = document.getElementById('localList');

  let listings = [...sampleListings];

  function renderListings(list) {
    cards.innerHTML = '';
    if (list.length === 0) {
      cards.innerHTML = '<p>No homestays found. Try another search.</p>';
      return;
    }
    list.forEach(item => {
      const node = template.content.cloneNode(true);
      node.querySelector('.card-img').src = item.img || 'images/placeholder.jpg';
      node.querySelector('.card-title').textContent = item.title;
      node.querySelector('.card-desc').textContent = item.desc;
      node.querySelector('.card-city').textContent = item.city;
      node.querySelector('.card-price').textContent = `₹ ${item.price}`;
      node.querySelector('.viewBtn').addEventListener('click', () => {
        alert(item.title + '\n\n' + item.desc + '\n\nCity: ' + item.city + '\nPrice: ₹' + item.price);
      });
      node.querySelector('.bookBtn').addEventListener('click', () => {
        const nights = prompt('How many nights?');
        if (nights && !isNaN(nights)) {
          alert(`Booking request sent for ${nights} night(s). Host will confirm soon.`);
        }
      });
      cards.appendChild(node);
    });
  }

  function renderLocal() {
    localList.innerHTML = '';
    localAttractions.forEach(a => {
      const li = document.createElement('li');
      li.textContent = a;
      localList.appendChild(li);
    });
  }

  searchBtn.addEventListener('click', () => {
    const q = searchInput.value.trim().toLowerCase();
    const filtered = listings.filter(l =>
      l.title.toLowerCase().includes(q) ||
      l.city.toLowerCase().includes(q) ||
      l.desc.toLowerCase().includes(q)
    );
    renderListings(filtered);
  });

  searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchBtn.click();
  });

  hostForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = new FormData(hostForm);
    const newListing = {
      id: Date.now(),
      title: form.get('title'),
      city: form.get('city'),
      price: Number(form.get('price')),
      desc: form.get('desc'),
      img: 'images/placeholder.jpg'
    };
    listings.unshift(newListing);
    renderListings(listings);
    hostMsg.textContent = 'Listing submitted! It appears locally — integrate backend to persist.';
    hostForm.reset();
    setTimeout(()=> hostMsg.textContent = '', 4000);
  });

  // initial render
  renderListings(listings);
  renderLocal();
});
