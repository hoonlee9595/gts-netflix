const API_KEY = '656ab936f8951d724f792cd7c32f069f';
const API_URL = `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&language=ko-KR&page=1`;

const moviesContainer = document.getElementById('moviesContainer');
const header = document.querySelector('.header');

// 헤더 스크롤 효과
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// 영화 데이터 가져오기
async function fetchMovies() {
    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        displayMovies(data.results);
    } catch (error) {
        console.error('영화 데이터를 가져오는 중 오류 발생:', error);
        displayError('영화를 불러오는 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.');
    }
}

// 영화 카드 표시
function displayMovies(movies) {
    if (!movies || movies.length === 0) {
        moviesContainer.innerHTML = '<div class="error">표시할 영화가 없습니다.</div>';
        return;
    }

    moviesContainer.innerHTML = '';

    movies.forEach(movie => {
        const movieCard = createMovieCard(movie);
        moviesContainer.appendChild(movieCard);
    });
}

// 개봉일 포맷팅 함수
function formatReleaseDate(dateString) {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}.${month}.${day}`;
}

// 영화 카드 생성
function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';

    const posterPath = movie.poster_path 
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : 'https://via.placeholder.com/500x750/2f2f2f/ffffff?text=No+Image';

    const releaseDate = movie.release_date 
        ? formatReleaseDate(movie.release_date)
        : '날짜 미상';

    const overview = movie.overview 
        ? (movie.overview.length > 120 ? movie.overview.substring(0, 120) + '...' : movie.overview)
        : '요약 정보가 없습니다.';

    card.innerHTML = `
        <img src="${posterPath}" alt="${movie.title}" class="movie-poster" 
             onerror="this.src='https://via.placeholder.com/500x750/2f2f2f/ffffff?text=No+Image'">
        <div class="movie-info">
            <h3 class="movie-title">${movie.title}</h3>
            <p class="movie-release-date">${releaseDate}</p>
            <p class="movie-overview">${overview}</p>
        </div>
    `;

    // 카드 클릭 시 상세 정보 (선택사항)
    card.addEventListener('click', () => {
        console.log('영화 선택:', movie.title);
        // 여기에 상세 페이지로 이동하는 로직을 추가할 수 있습니다
    });

    return card;
}

// 에러 메시지 표시
function displayError(message) {
    moviesContainer.innerHTML = `<div class="error">${message}</div>`;
}

// 페이지 로드 시 영화 데이터 가져오기
document.addEventListener('DOMContentLoaded', () => {
    fetchMovies();
});
