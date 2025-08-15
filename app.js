// Pune Tourism Website - Enhanced JavaScript with Authentic Images (Fixed)

// Enhanced destination data with authentic images
const destinationData = {
  "categories": {
    "Historical Sites": [
      {
        "name": "Shaniwar Wada",
        "description": "Built in 1732 by Peshwa Baji Rao I, this historical fortification was the seat of the Peshwa rulers of Maratha Empire until 1818. Famous for its architectural beauty and light & sound show.",
        "timings": "9:30 AM - 5:00 PM (Daily)",
        "entry_fee": "Indians: ₹20, Foreigners: ₹250, Light & Sound Show: ₹25",
        "address": "Shaniwar Peth, Pune, Maharashtra, 411030",
        "highlights": ["Maratha Architecture", "Light & Sound Show", "Five Gates", "Historical Significance"],
        "contact": "020 2612 6867",
        "category": "Historical Sites",
        "image": "https://pplx-res.cloudinary.com/image/upload/v1755247198/pplx_project_search_images/c244cd8a791e841c8476802ed191b201257dcec2.png",
        "fee_numeric": 20
      },
      {
        "name": "Aga Khan Palace",
        "description": "Built in 1892 by Sultan Muhammed Shah Aga Khan III, this palace is famous for being the prison of Mahatma Gandhi during Quit India Movement. Now serves as Gandhi Memorial.",
        "timings": "9:00 AM - 5:30 PM",
        "entry_fee": "Indians: ₹25, Foreigners: ₹300, Children: ₹5",
        "address": "Pune Nagar Road, Kalyani Nagar, Pune, Maharashtra, 411014",
        "highlights": ["Gandhi Memorial", "Italian Architecture", "Kasturba Gandhi Samadhi", "Museum"],
        "contact": "020 2688 0250",
        "category": "Historical Sites",
        "image": "https://pplx-res.cloudinary.com/image/upload/v1755076549/pplx_project_search_images/a7483e26b22a14e0fcef05d57cfab721c4c43670.png",
        "fee_numeric": 25
      },
      {
        "name": "Sinhagad Fort",
        "description": "Ancient hill fortress located 28 km southwest of Pune, famous for the Battle of Sinhagad in 1670. Popular trekking destination with stunning views.",
        "timings": "24 hours (Fort accessible anytime)",
        "entry_fee": "No entry fee for fort, Parking charges apply",
        "address": "Donje Village, Haveli Taluka, Pune District",
        "highlights": ["Trekking", "Historical Battle Site", "Scenic Views", "Tanaji Memorial"],
        "contact": "N/A",
        "category": "Historical Sites",
        "image": "https://pplx-res.cloudinary.com/image/upload/v1755247197/pplx_project_search_images/05f1010f11c3bba6987ab3fdb18ffa4dbc76ec98.png",
        "fee_numeric": 0
      }
    ],
    "Religious Places": [
      {
        "name": "Dagdusheth Ganpati Temple",
        "description": "One of the most famous Ganpati temples in Maharashtra, established in 1893. The main idol is insured for ₹10 million and attracts thousands of devotees daily.",
        "timings": "5:30 AM - 11:00 PM (Daily)",
        "entry_fee": "Free Entry",
        "address": "Ganpati Bhavan, 250, Chhatrapati Shivaji Maharaj Rd, Budhwar Peth, Pune",
        "highlights": ["Famous Ganesh Festival", "Gold Decorated Idol", "Daily Aartis", "Philanthropic Activities"],
        "contact": "+91 20 24496464",
        "category": "Religious Places",
        "image": "https://pplx-res.cloudinary.com/image/upload/v1755243450/pplx_project_search_images/54cd20a8c2a7c7b63b944c3f0a30d84be6c86eb6.png",
        "fee_numeric": 0
      },
      {
        "name": "Pataleshwar Cave Temple",
        "description": "8th-century rock-cut Hindu temple dedicated to Lord Shiva, carved out of a single rock during Rashtrakuta period. Features circular Nandi mandapa.",
        "timings": "8:00 AM - 5:30 PM",
        "entry_fee": "Free Entry",
        "address": "Jangali Maharaj Road, Revenue Colony, Shivajinagar, Pune",
        "highlights": ["Monolithic Architecture", "8th Century Heritage", "ASI Protected", "Rock-cut Temple"],
        "contact": "0932 9883 370",
        "category": "Religious Places",
        "image": "https://pplx-res.cloudinary.com/image/upload/v1755247199/pplx_project_search_images/96a193902d5d205dbc3d161d734008755a21daa0.png",
        "fee_numeric": 0
      },
      {
        "name": "Osho Ashram",
        "description": "Founded by Osho Rajneesh, this 32-acre international meditation resort attracts visitors worldwide for spiritual programs, meditation, and wellness activities.",
        "timings": "6:00 AM - 10:30 PM",
        "entry_fee": "Indians: ₹1000/day, Foreigners: ₹2000/day (various packages available)",
        "address": "No.17, Welcome Center, 1st Lane, Koregaon Park, Pune",
        "highlights": ["Meditation Programs", "Spiritual Wellness", "International Community", "Lush Gardens"],
        "contact": "206 6019 999",
        "category": "Religious Places",
        "image": "https://pplx-res.cloudinary.com/image/upload/v1754885839/pplx_project_search_images/51807b79ab1fa6d953fc6e28631388ec0c3562a6.png",
        "fee_numeric": 1000
      }
    ],
    "Parks & Gardens": [
      {
        "name": "Rajiv Gandhi Zoological Park",
        "description": "Spread over 130 acres, houses 365 animals and 140 endangered species. Features snake park, main zoo area, Katraj Lake, and animal orphanage.",
        "timings": "9:00 AM - 5:00 PM (Closed on Wednesdays)",
        "entry_fee": "Adults: ₹40, Children: ₹25, Battery Vehicle: ₹40/person",
        "address": "Katraj, Pune, Maharashtra",
        "highlights": ["White Tiger", "Snake Park", "Boating at Katraj Lake", "Animal Adoption Scheme"],
        "contact": "020 24392088",
        "category": "Parks & Gardens",
        "image": "https://pplx-res.cloudinary.com/image/upload/v1755247220/pplx_project_search_images/cbd201d9e4a441ffb70507492171b4c0223b5459.png",
        "fee_numeric": 40
      },
      {
        "name": "Empress Garden",
        "description": "Beautiful botanical garden with lush green lawns, jogging tracks, and variety of plants. Perfect for morning walks and family picnics.",
        "timings": "6:00 AM - 8:00 PM",
        "entry_fee": "₹5 per person",
        "address": "Race Course Road, Pune Cantonment",
        "highlights": ["Botanical Collection", "Jogging Track", "Rose Garden", "Peaceful Environment"],
        "contact": "N/A",
        "category": "Parks & Gardens",
        "image": "https://pplx-res.cloudinary.com/image/upload/v1755247220/pplx_project_search_images/81fddc6dee67049a34daba2a53129109feb43fde.png",
        "fee_numeric": 5
      }
    ],
    "Museums": [
      {
        "name": "Darshan Museum",
        "description": "Museum with immersive 3D visuals and multimedia depicting the life and teachings of Sadhu Vaswani, set in a serene environment for reflection.",
        "timings": "9:00 AM - 6:00 PM (Closed on Mondays)",
        "entry_fee": "₹100 for adults, ₹50 for children",
        "address": "Sadhu Vaswani Path, Camp, Pune",
        "highlights": ["3D Visual Experience", "Interactive Exhibits", "Spiritual Learning", "Modern Technology"],
        "contact": "020 26129999",
        "category": "Museums",
        "image": "https://pplx-res.cloudinary.com/image/upload/v1755247241/pplx_project_search_images/cb6bb760ef4871e013bf3d589622530e71de7462.png",
        "fee_numeric": 100
      },
      {
        "name": "Raja Dinkar Kelkar Museum",
        "description": "Houses an extensive collection of Indian arts, crafts, and cultural objects collected by Dr. Dinkar G. Kelkar over his lifetime.",
        "timings": "10:00 AM - 5:30 PM (Closed on Mondays)",
        "entry_fee": "Indians: ₹25, Foreigners: ₹300",
        "address": "1378, Natu Baag, Off Bajirao Road, Shukrawar Peth",
        "highlights": ["Traditional Arts & Crafts", "Musical Instruments", "Cultural Artifacts", "Educational Value"],
        "contact": "020 24487101",
        "category": "Museums",
        "image": "https://pplx-res.cloudinary.com/image/upload/v1755247220/pplx_project_search_images/47ff81c2f224f0bb366f2b0dcdefadc0658c40bb.png",
        "fee_numeric": 25
      }
    ],
    "Adventure & Nature": [
      {
        "name": "Lohagad and Visapur Forts",
        "description": "Twin forts located 65 km west of Pune, connected by a ridge called 'gaymukh'. Popular trekking destinations with historical significance.",
        "timings": "24 hours (accessible anytime)",
        "entry_fee": "No entry fee, train fare to Malavali station",
        "address": "Lohgad Wadi Village, near Lonavala",
        "highlights": ["Twin Forts", "Trekking Adventure", "Historical Caves", "Panoramic Views"],
        "contact": "N/A",
        "category": "Adventure & Nature",
        "image": "https://pplx-res.cloudinary.com/image/upload/v1754966721/pplx_project_search_images/9163e7c1125da3f9ec35606524247ba95cc4378b.png",
        "fee_numeric": 0
      },
      {
        "name": "Khadakwasla Dam",
        "description": "Picturesque dam on Mutha River, 20 km from Pune city. Popular for boating, water sports, and scenic views of surrounding hills.",
        "timings": "6:00 AM - 6:00 PM",
        "entry_fee": "No entry fee, Boating charges extra",
        "address": "Khadakwasla, Pune District",
        "highlights": ["Water Sports", "Boating", "Scenic Beauty", "Hill Views"],
        "contact": "N/A",
        "category": "Adventure & Nature",
        "image": "https://pplx-res.cloudinary.com/image/upload/v1755247240/pplx_project_search_images/84dd147557b483d8451d2f2559b8557845b8591f.png",
        "fee_numeric": 0
      }
    ]
  }
};

// Application State
class PuneTourismApp {
  constructor() {
    this.allDestinations = [];
    this.filteredDestinations = [];
    this.currentFilter = 'All';
    this.currentSearchQuery = '';
    this.currentSort = 'default';
    this.isInitialized = false;
    this.searchDebounceTimer = null;
    
    // Initialize the app when DOM is ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.init());
    } else {
      this.init();
    }
  }
  
  // Initialize application
  init() {
    console.log('Initializing Pune Tourism App...');
    this.loadDestinations();
    this.setupEventListeners();
    this.initTheme();
    this.setupScrollAnimations();
    this.setupBackToTop();
    this.isInitialized = true;
    console.log('App initialized successfully with authentic images');
  }
  
  // Load and prepare destination data
  loadDestinations() {
    this.allDestinations = [];
    Object.keys(destinationData.categories).forEach(category => {
      this.allDestinations.push(...destinationData.categories[category]);
    });
    this.filteredDestinations = [...this.allDestinations];
    this.renderDestinations();
    console.log(`Loaded ${this.allDestinations.length} destinations with authentic images`);
  }
  
  // Set up all event listeners - Fixed
  setupEventListeners() {
    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.toggleTheme();
      });
    }
    
    // Mobile menu
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    if (mobileMenuBtn && navLinks) {
      mobileMenuBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.toggleMobileMenu();
      });
      
      // Close menu when clicking nav links
      navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => this.closeMobileMenu());
      });
    }
    
    // Search functionality - Completely fixed
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
      // Remove readonly and ensure input is interactive
      searchInput.removeAttribute('readonly');
      searchInput.disabled = false;
      searchInput.style.pointerEvents = 'auto';
      searchInput.style.userSelect = 'text';
      
      // Clear existing event listeners
      const newSearchInput = searchInput.cloneNode(true);
      searchInput.parentNode.replaceChild(newSearchInput, searchInput);
      
      // Add fresh event listeners
      newSearchInput.addEventListener('input', (e) => {
        const query = e.target.value;
        clearTimeout(this.searchDebounceTimer);
        this.searchDebounceTimer = setTimeout(() => {
          this.handleSearch(query);
        }, 300);
      });
      
      newSearchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
          this.handleSearch(e.target.value);
        }
      });
      
      // Ensure input is focusable
      newSearchInput.tabIndex = 0;
    }
    
    // Filter buttons - Fixed
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const category = e.target.getAttribute('data-category') || e.target.dataset.category;
        this.handleFilter(category);
      });
    });
    
    // Sort dropdown - Fixed
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
      sortSelect.disabled = false;
      sortSelect.style.pointerEvents = 'auto';
      
      const newSortSelect = sortSelect.cloneNode(true);
      sortSelect.parentNode.replaceChild(newSortSelect, sortSelect);
      
      newSortSelect.addEventListener('change', (e) => {
        e.preventDefault();
        this.handleSort(e.target.value);
      });
    }
    
    // Modal functionality
    const modal = document.getElementById('destinationModal');
    const modalClose = document.getElementById('modalClose');
    
    if (modalClose) {
      modalClose.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.closeModal();
      });
    }
    
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.classList.contains('modal-overlay')) {
          this.closeModal();
        }
      });
    }
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.closeModal();
        this.closeMobileMenu();
      }
    });
    
    // Smooth scroll for navigation - Fixed
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = anchor.getAttribute('href').substring(1);
        const target = document.getElementById(targetId);
        if (target) {
          this.smoothScrollTo(target);
        }
      });
    });
  }
  
  // Theme Management with localStorage persistence
  initTheme() {
    try {
      const savedTheme = localStorage.getItem('puneTheme') || 'light';
      this.setTheme(savedTheme);
    } catch (e) {
      console.warn('LocalStorage not available, using default theme');
      this.setTheme('light');
    }
  }
  
  toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    this.setTheme(newTheme);
    console.log(`Theme toggled from ${currentTheme} to ${newTheme}`);
  }
  
  setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('puneTheme', theme);
    } catch (e) {
      console.warn('Could not save theme to localStorage');
    }
  }
  
  // Mobile Menu Management
  toggleMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    
    if (mobileMenuBtn && navLinks) {
      mobileMenuBtn.classList.toggle('active');
      navLinks.classList.toggle('active');
    }
  }
  
  closeMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    
    if (mobileMenuBtn && navLinks) {
      mobileMenuBtn.classList.remove('active');
      navLinks.classList.remove('active');
    }
  }
  
  // Search functionality - Fixed
  handleSearch(query) {
    this.currentSearchQuery = query.toLowerCase().trim();
    this.applyFilters();
    console.log(`Search executed: "${query}"`);
  }
  
  // Filter functionality - Fixed
  handleFilter(category) {
    this.currentFilter = category;
    
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
      const btnCategory = btn.getAttribute('data-category') || btn.dataset.category;
      btn.classList.toggle('active', btnCategory === category);
    });
    
    this.applyFilters();
    console.log(`Filter applied: ${category}`);
  }
  
  // Sort functionality - Fixed
  handleSort(sortType) {
    this.currentSort = sortType;
    this.applyFilters();
    console.log(`Sort applied: ${sortType}`);
  }
  
  // Apply all filters and sorting
  applyFilters() {
    let filtered = [...this.allDestinations];
    
    // Apply category filter
    if (this.currentFilter !== 'All') {
      filtered = filtered.filter(dest => dest.category === this.currentFilter);
    }
    
    // Apply search filter
    if (this.currentSearchQuery) {
      filtered = filtered.filter(dest => 
        dest.name.toLowerCase().includes(this.currentSearchQuery) ||
        dest.description.toLowerCase().includes(this.currentSearchQuery) ||
        dest.category.toLowerCase().includes(this.currentSearchQuery) ||
        dest.highlights.some(highlight => 
          highlight.toLowerCase().includes(this.currentSearchQuery)
        )
      );
    }
    
    // Apply sorting
    this.sortDestinations(filtered);
    
    this.filteredDestinations = filtered;
    this.renderDestinations();
  }
  
  // Sort destinations
  sortDestinations(destinations) {
    switch (this.currentSort) {
      case 'name-asc':
        destinations.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        destinations.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'fee-asc':
        destinations.sort((a, b) => a.fee_numeric - b.fee_numeric);
        break;
      case 'fee-desc':
        destinations.sort((a, b) => b.fee_numeric - a.fee_numeric);
        break;
      default:
        // Keep original order
        break;
    }
  }
  
  // Render destinations with authentic images - Fixed to ensure images load
  renderDestinations() {
    const grid = document.getElementById('destinationsGrid');
    if (!grid) return;
    
    if (this.filteredDestinations.length === 0) {
      grid.innerHTML = `
        <div class="no-results">
          <h3>No destinations found</h3>
          <p>Try adjusting your search or filter criteria</p>
        </div>
      `;
      return;
    }
    
    grid.innerHTML = this.filteredDestinations.map((dest, index) => `
      <div class="destination-card fade-in" 
           data-destination-name="${dest.name}"
           tabindex="0" 
           role="button" 
           aria-label="View details for ${dest.name}" 
           style="animation-delay: ${index * 0.1}s">
        <div class="destination-image">
          <img src="${dest.image}" 
               alt="${dest.name} - Authentic view of this famous Pune tourist destination" 
               loading="lazy"
               style="width: 100%; height: 100%; object-fit: cover;"
               onerror="console.error('Image failed to load for ${dest.name}:', this.src); this.style.display='none'; this.parentNode.innerHTML='<div style=\\'display:flex;align-items:center;justify-content:center;height:100%;font-size:3rem;background:var(--color-bg-1);color:var(--color-primary);\\'>🏛️</div>';">
        </div>
        <div class="destination-content">
          <div class="category-tag">${dest.category}</div>
          <h3 class="destination-title">${dest.name}</h3>
          <p class="destination-description">${dest.description}</p>
          <div class="destination-info">
            <div class="info-item">
              <span>🕐</span>
              <span>${dest.timings}</span>
            </div>
            <div class="info-item">
              <span>💰</span>
              <span>${dest.entry_fee}</span>
            </div>
          </div>
          <button class="btn btn--primary view-details-btn" onclick="event.stopPropagation();">View Details</button>
        </div>
      </div>
    `).join('');
    
    // Add click listeners to destination cards - Fixed
    grid.querySelectorAll('.destination-card').forEach(card => {
      const destinationName = card.getAttribute('data-destination-name');
      
      card.addEventListener('click', (e) => {
        // Prevent opening modal when clicking the View Details button
        if (e.target.classList.contains('view-details-btn')) {
          return;
        }
        this.openModal(destinationName);
      });
      
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.openModal(destinationName);
        }
      });
      
      // Add click listener to View Details button
      const viewDetailsBtn = card.querySelector('.view-details-btn');
      if (viewDetailsBtn) {
        viewDetailsBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          this.openModal(destinationName);
        });
      }
    });
    
    console.log(`Rendered ${this.filteredDestinations.length} destinations with authentic images`);
  }
  
  // Open destination modal with enhanced Google Maps integration
  openModal(destinationName) {
    const destination = this.allDestinations.find(dest => dest.name === destinationName);
    if (!destination) {
      console.error('Destination not found:', destinationName);
      return;
    }
    
    const modal = document.getElementById('destinationModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalContent = document.getElementById('modalContent');
    
    if (!modal || !modalTitle || !modalContent) return;
    
    modalTitle.textContent = destination.name;
    
    // Create Google Maps embed URL
    const encodedAddress = encodeURIComponent(destination.address);
    const mapsUrl = `https://www.google.com/maps?q=${encodedAddress}&output=embed`;
    
    modalContent.innerHTML = `
      <div class="modal-info">
        <h4>📍 Description</h4>
        <p>${destination.description}</p>
      </div>
      
      <div class="modal-info">
        <h4>⏰ Timings</h4>
        <p>${destination.timings}</p>
      </div>
      
      <div class="modal-info">
        <h4>💰 Entry Fee</h4>
        <p>${destination.entry_fee}</p>
      </div>
      
      <div class="modal-info">
        <h4>📍 Address</h4>
        <p>${destination.address}</p>
      </div>
      
      ${destination.contact && destination.contact !== 'N/A' ? `
      <div class="modal-info">
        <h4>📞 Contact</h4>
        <p>${destination.contact}</p>
      </div>
      ` : ''}
      
      <div class="modal-info">
        <h4>✨ Highlights</h4>
        <div class="highlights-list">
          ${destination.highlights.map(highlight => `
            <span class="highlight-tag">${highlight}</span>
          `).join('')}
        </div>
      </div>
      
      <div class="modal-info">
        <h4>🗺️ Location Map</h4>
        <div class="maps-container">
          <iframe src="${mapsUrl}" 
                  allowfullscreen="" 
                  loading="lazy" 
                  referrerpolicy="no-referrer-when-downgrade"
                  title="Map showing location of ${destination.name} in Pune">
          </iframe>
        </div>
      </div>
    `;
    
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    
    // Focus management for accessibility
    setTimeout(() => {
      const closeBtn = document.getElementById('modalClose');
      if (closeBtn) closeBtn.focus();
    }, 100);
    
    console.log('Modal opened for:', destinationName);
  }
  
  // Close modal
  closeModal() {
    const modal = document.getElementById('destinationModal');
    if (modal) {
      modal.classList.add('hidden');
      document.body.style.overflow = '';
    }
  }
  
  // Smooth scroll functionality - Fixed
  smoothScrollTo(target) {
    const navbar = document.getElementById('navbar');
    const navbarHeight = navbar ? navbar.offsetHeight : 0;
    const targetPosition = target.offsetTop - navbarHeight - 20;
    
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  }
  
  // Back to top functionality - Completely fixed
  setupBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    if (!backToTopBtn) return;
    
    // Remove any existing listeners by cloning the node
    const newBackToTopBtn = backToTopBtn.cloneNode(true);
    backToTopBtn.parentNode.replaceChild(newBackToTopBtn, backToTopBtn);
    
    // Add proper back to top functionality
    newBackToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      // Scroll to top
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      
      console.log('Back to top clicked - scrolling to top');
    });
    
    // Show/hide back to top button based on scroll position
    const handleScroll = () => {
      if (window.pageYOffset > 400) {
        newBackToTopBtn.classList.add('visible');
      } else {
        newBackToTopBtn.classList.remove('visible');
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    
    // Initial check
    handleScroll();
  }
  
  // Scroll animations with Intersection Observer
  setupScrollAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);
    
    // Set up initial state and observe elements
    setTimeout(() => {
      const animateElements = document.querySelectorAll('.destination-card, .tip-card, .festival-card');
      animateElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
      });
    }, 100);
    
    // Navbar scroll effect
    this.setupNavbarScrollEffect();
  }
  
  // Navbar scroll effect
  setupNavbarScrollEffect() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    
    const handleScroll = () => {
      const currentScrollY = window.pageYOffset;
      
      // Add/remove scrolled class for styling
      if (currentScrollY > 100) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };
    
    window.addEventListener('scroll', handleScroll);
  }
}

// Global utility functions
window.scrollToSection = function(sectionId) {
  const section = document.getElementById(sectionId);
  if (section && window.app) {
    window.app.smoothScrollTo(section);
  }
};

// Initialize the application
window.app = new PuneTourismApp();

console.log('🎉 Pune Tourism Website with Authentic Images loaded and fully functional!');