const movies = [
    {
        id: 1, title: "Dune: Part Two", genre: "Sci-Fi", duration: "166 min", rating: "4.8/5",
        poster: "dune.jpg", // Generic Sci-Fi abstract planet
        synopsis: "Paul Atreides se une a Chani y a los Fremen mientras inicia una guerra de venganza contra los conspiradores que destruyeron a su familia.",
        times: ["14:30", "17:45", "19:00", "21:15"]
    },
    {
        id: 2, title: "Oppenheimer", genre: "Drama", duration: "180 min", rating: "4.9/5",
        poster: "oppenheimer.jpg", // Spark / explosion abstract
        synopsis: "La historia del científico J. Robert Oppenheimer y su papel en el desarrollo de la bomba atómica en el Proyecto Manhattan.",
        times: ["13:00", "16:20", "20:00"]
    },
    {
        id: 3, title: "Kung Fu Panda 4", genre: "Animación", duration: "94 min", rating: "4.2/5",
        poster: "kungfupanda4.jpg", // Generic oriental landscape
        synopsis: "Po se prepara para convertirse en el líder espiritual del Valle de la Paz y busca un nuevo Guerrero Dragón.",
        times: ["10:30", "12:45", "15:00", "17:15"]
    },
    {
        id: 4, title: "Godzilla x Kong", genre: "Acción", duration: "115 min", rating: "4.5/5",
        poster: "godzilakong.png", // Monster / lizard abstract
        synopsis: "El todopoderoso Kong y el temible Godzilla se enfrentan contra una colosal amenaza escondida dentro de nuestro mundo.",
        times: ["16:00", "18:30", "21:00"]
    },
    {
        id: 5, title: "Intensa-Mente 2", genre: "Animación", duration: "100 min", rating: "4.7/5",
        poster: "intensamente2.jpg", // Colorful abstract
        synopsis: "Nuevas emociones llegan a la mente de Riley mientras atraviesa la adolescencia.",
        times: ["11:00", "13:20", "15:40"]
    },
    {
        id: 6, title: "Dragon Ball Super Hero", genre: "Acción", duration: "148 min", rating: "4.6/5",
        poster: "dragonballsuperhero.jpg ", // Powers /Fight
        synopsis: "Secuela de Dragon Ball Super: Broly. Piccolo, personaje emblemático de la historia creada por Akira Toriyama, es el centro de la acción en esta nueva película. En esta ocasión, el Ejército Red Ribbon - al que se enfrentó Goku en el pasado- ha regresado con dos nuevos androides para desafiarle a él y a sus amigos.",
        times: ["15:15", "18:45", "22:00"]
    }
];

document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
    });

    // 2. Intersection Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    document.querySelectorAll('.fade-in-section').forEach(section => observer.observe(section));

    // 3. Render Cards
    const carousel = document.getElementById('movies-carousel');
    function renderMovies(filter = 'all') {
        carousel.innerHTML = '';
        const filtered = filter === 'all' ? movies : movies.filter(m => m.genre === filter);
        filtered.forEach(movie => {
            const card = document.createElement('div');
            card.className = 'movie-card';
            card.innerHTML = `
                <img src="${movie.poster}" alt="${movie.title}" class="movie-poster" loading="lazy">
                <div class="movie-overlay">
                    <div class="movie-info">
                        <h3>${movie.title}</h3>
                        <p>${movie.genre}</p>
                        <button class="btn-card" onclick="openModal(${movie.id})">Ver Horarios</button>
                    </div>
                </div>
            `;
            carousel.appendChild(card);
        });
    }
    renderMovies();

    // Filters logic
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            const genre = e.target.getAttribute('data-filter');
            renderMovies(genre);
        });
    });

    // 4. Carousel Scroll
    const btnLeft = document.getElementById('btn-left');
    const btnRight = document.getElementById('btn-right');
    const scrollAmount = 300;
    btnRight.addEventListener('click', () => carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' }));
    btnLeft.addEventListener('click', () => carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' }));

    // 5. Modal Logic
    const modal = document.getElementById('movie-modal');
    window.openModal = function(id) {
        const movie = movies.find(m => m.id === id);
        if (!movie) return;

        document.getElementById('modal-poster').style.backgroundImage = `url(${movie.poster})`;
        document.getElementById('modal-genre').textContent = movie.genre;
        document.getElementById('modal-title').textContent = movie.title;
        document.getElementById('modal-duration').textContent = movie.duration;
        document.getElementById('modal-rating').textContent = movie.rating;
        document.getElementById('modal-synopsis').textContent = movie.synopsis;

        const timesContainer = document.getElementById('modal-times');
        timesContainer.innerHTML = '';
        movie.times.forEach(time => {
            const timeBtn = document.createElement('button');
            timeBtn.className = 'time-slot';
            timeBtn.textContent = time;
            timeBtn.onclick = function() {
                document.querySelectorAll('.time-slot').forEach(btn => btn.classList.remove('selected'));
                this.classList.add('selected');
            };
            timesContainer.appendChild(timeBtn);
        });

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    const closeModalBtn = document.getElementById('close-modal');
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
    closeModalBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('active')) closeModal(); });

    // Parallax hero background bonus
    const heroBg = document.querySelector('.hero-background');
    document.addEventListener('mousemove', (e) => {
        if(window.scrollY < window.innerHeight) {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 50;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 50;
            heroBg.style.transform = `scale(1.05) translate(${xAxis}px, ${yAxis}px)`;
        }
    });
});
