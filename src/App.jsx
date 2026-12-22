import React, { createContext, useContext, useEffect, useState } from "react";
import {
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Fish,
  Heart,
  Mail,
  MapPin,
  Minus,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Truck,
  User,
  Waves,
  X,
} from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import api from "./api";
import AdminApp from "./Admin";

const StoreContext = createContext(null);
const money = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;
const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?auto=format&fit=crop&w=1200&q=85";
const cartProductCount = (cart) => (cart?.items || []).length;
const reveal = { hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } };

function recoverImage(event) {
  const image = event.currentTarget;
  if (image.dataset.fallbackApplied) {
    image.style.display = "none";
    return;
  }
  image.dataset.fallbackApplied = "true";
  image.src = FALLBACK_IMAGE;
}

function readStoredUser() {
  for (const key of [
    "aquamart_user",
    "user",
    "userData",
    "userInfo",
    "currentUser",
    "authUser",
  ]) {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || "null");
      const profile = saved?.user || saved?.profile || saved;
      if (profile && typeof profile === "object" && profile.email)
        return {
          id: profile._id || profile.id || "",
          name: profile.name || "",
          email: profile.email,
          mobile: profile.mobile || profile.phone || profile.phoneNumber || "",
          role: profile.role || "",
          accountType: profile.accountType || "",
          lastLogin: profile.lastLogin || "",
          mustChangePassword: Boolean(profile.mustChangePassword),
        };
    } catch {}
  }
  const email = localStorage.getItem("aquamart_email") || "";
  return email
    ? {
        name: "",
        email,
        accountType: "",
        lastLogin: "",
        mustChangePassword: false,
      }
    : null;
}

function useStore() {
  return useContext(StoreContext);
}

function Header() {
  const { authenticated, cartCount, user } = useStore();
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false),
    [searchTerm, setSearchTerm] = useState(""),
    [searchResults, setSearchResults] = useState([]),
    [searching, setSearching] = useState(false);
  useEffect(() => {
    const query = searchTerm.trim();
    if (!searchOpen || query.length < 2) {
      setSearchResults([]);
      setSearching(false);
      return;
    }
    let active = true;
    const timeout = setTimeout(() => {
      setSearching(true);
      api
        .get("/products", { params: { search: query, limit: 5 } })
        .then((response) => {
          if (active) setSearchResults(response.data.items || []);
        })
        .catch(() => {
          if (active) setSearchResults([]);
        })
        .finally(() => {
          if (active) setSearching(false);
        });
    }, 280);
    return () => {
      active = false;
      clearTimeout(timeout);
    };
  }, [searchOpen, searchTerm]);
  function submitSearch(event) {
    event.preventDefault();
    const query = searchTerm.trim();
    if (!query) return;
    setSearchOpen(false);
    navigate(`/shop?search=${encodeURIComponent(query)}`);
  }
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="AquaMart home">
          <span className="brand-mark">
            <Fish size={25} strokeWidth={2.2} />
          </span>
          <span className="brand-copy">
            <strong>
              Aqua<span>Mart</span>
            </strong>
            <small>SEAFOOD MARKET</small>
          </span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          <Link to="/">Home</Link>
          <Link to="/shop">Shop seafood</Link>
          <Link to="/story">About us</Link>
          <Link to="/contact">Contact us</Link>
          {user?.role === "admin" && <Link to="/admin">Admin</Link>}
        </nav>
        <div className="header-actions">
          <button
            className="icon-link search-toggle"
            type="button"
            aria-label={searchOpen ? "Close search" : "Search seafood"}
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen(!searchOpen)}
          >
            {searchOpen ? <X size={20} /> : <Search size={20} />}
            <span className="action-label">Search</span>
          </button>
          <Link
            className="icon-link"
            to={authenticated ? "/account" : "/login"}
            aria-label={authenticated ? "Your account" : "Sign in"}
          >
            <User size={20} />
            <span className="action-label">
              {authenticated ? "Account" : "Sign in"}
            </span>
          </Link>
          <Link
            className="cart-link"
            to="/cart"
            aria-label={`Shopping cart, ${cartCount} items`}
          >
            <span className="cart-icon">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="cart-count">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </span>
            <span className="action-label">Cart</span>
          </Link>
        </div>
      </div>
      {searchOpen && (
        <div className="header-search-panel">
          <form className="global-search-form" onSubmit={submitSearch}>
            <Search size={20} />
            <input
              autoFocus
              aria-label="Search all seafood"
              placeholder="Search fish, prawns, crab..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
            <button className="global-search-submit" type="submit">
              Search <ArrowRight size={16} />
            </button>
          </form>
          {searchTerm.trim().length >= 2 && (
            <div className="global-search-results">
              {searching ? (
                <p className="search-feedback">Searching the catch...</p>
              ) : searchResults.length ? (
                searchResults.map((product) => (
                  <Link
                    key={product._id}
                    to={`/product/${product._id}`}
                    className="search-result"
                    onClick={() => setSearchOpen(false)}
                  >
                    <img src={product.image || FALLBACK_IMAGE} alt="" />
                    <span>
                      <strong>{product.name}</strong>
                      <small>{product.category?.name || "Fresh seafood"}</small>
                    </span>
                    <b>{money(product.price)}</b>
                    <ChevronRight size={16} />
                  </Link>
                ))
              ) : (
                <p className="search-feedback">
                  No matching seafood found. Try another search.
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link to="/" className="brand brand-light">
            <span className="brand-mark">
              <Fish size={24} />
            </span>
            <span className="brand-copy">
              <strong>
                Aqua<span>Mart</span>
              </strong>
              <small>SEAFOOD MARKET</small>
            </span>
          </Link>
          <p>
            Good food begins with good sourcing. We bring the coast a little
            closer to your table.
          </p>
        </div>
        <div>
          <h3>Explore</h3>
          <Link to="/shop">Shop seafood</Link>
          <Link to="/story">About us</Link>
          <Link to="/contact">Contact us</Link>
          <Link to="/cart">Your cart</Link>
        </div>
        <div>
          <h3>Our promise</h3>
          <p>Thoughtful sourcing</p>
          <p>Freshness you can taste</p>
          <p>Careful delivery</p>
        </div>
        <div className="footer-note">
          <Waves size={25} />
          <p>
            From our coast
            <br />
            to your kitchen.
          </p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} AquaMart</span>
        <span>Fresh catch. Considered care.</span>
      </div>
    </footer>
  );
}

function ProductCard({ product, index = 0 }) {
  return (
    <motion.article
      className="product-card"
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: index * 0.045 }}
    >
      <Link to={`/product/${product._id}`} className="product-image-wrap">
        <img
          className="product-image"
          src={product.image}
          alt={product.name}
          loading="lazy"
        />
        <span className="image-tag">Fresh pick</span>
      </Link>
      <div className="product-info">
        <p className="eyebrow">{product.category?.name || "Fresh seafood"}</p>
        <Link to={`/product/${product._id}`}>
          <h3>{product.name}</h3>
        </Link>
        <p className="product-note">
          Carefully selected · {product.unit || "kg"}
        </p>
        <div className="product-bottom">
          <strong>
            {money(product.price)}
            <small> / {product.unit}</small>
          </strong>
          <Link
            className="round-arrow"
            to={`/product/${product._id}`}
            aria-label={`View ${product.name}`}
          >
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

function ProductGrid({ products }) {
  return products.length ? (
    <div className="product-grid">
      {products.map((product, index) => (
        <ProductCard key={product._id} product={product} index={index} />
      ))}
    </div>
  ) : (
    <div className="empty-state">
      <Fish size={28} />
      <h3>Today’s catch is on its way</h3>
      <p>There are no products to show right now. Please check back soon.</p>
    </div>
  );
}

function Home() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    api
      .get("/products?limit=8")
      .then((response) => setProducts(response.data.items || []))
      .catch(() => setProducts([]));
  }, []);
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <motion.div
            className="hero-copy"
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          >
            <motion.p className="eyebrow hero-eyebrow" variants={reveal}>
              <Waves size={16} /> THE COAST, CLOSER
            </motion.p>
            <motion.h1 variants={reveal}>
              A better kind
              <br />
              of <em>fresh catch.</em>
            </motion.h1>
            <motion.p className="hero-description" variants={reveal}>
              Thoughtfully sourced seafood, handled with care and brought to
              your doorstep while it’s at its best.
            </motion.p>
            <motion.div className="hero-ctas" variants={reveal}>
              <Link to="/shop" className="button button-coral">
                Explore the catch <ArrowRight size={17} />
              </Link>
              <Link to="/story" className="text-link light-link">
                Get to know us <ChevronRight size={16} />
              </Link>
            </motion.div>
            <motion.div className="hero-proof" variants={reveal}>
              <span>
                <Check size={15} /> Carefully selected
              </span>
              <span>
                <Check size={15} /> Delivered fresh
              </span>
            </motion.div>
          </motion.div>
          <motion.div
            className="hero-photo"
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <img
              className="hero-poster"
              src={FALLBACK_IMAGE}
              alt="Fresh seafood ready to prepare"
            />
            <video
              className="hero-video"
              autoPlay
              muted
              loop
              playsInline
              poster={FALLBACK_IMAGE}
              aria-label="Ocean waves moving along the shore"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            >
              <source
                src="https://videos.pexels.com/video-files/41367384/17739503_2560_1440_30fps.mp4"
                type="video/mp4"
              />
            </video>
            <div className="photo-caption">
              <span className="caption-icon">
                <Sparkles size={17} />
              </span>
              <span>
                <strong>Good things from the sea</strong>
                <small>Picked with care, every day</small>
              </span>
            </div>
            <span className="photo-index">01 / THE DAILY CATCH</span>
          </motion.div>
        </div>
        <div className="hero-bottom-rule">
          <div className="container">
            <span>SEAFOOD WITH A SENSE OF PLACE</span>
            <span>
              MADE FOR YOUR TABLE <ArrowRight size={14} />
            </span>
          </div>
        </div>
      </section>
      <section className="promise-strip">
        <div className="container promise-grid">
          <div>
            <Truck />
            <span>
              <strong>Careful delivery</strong>
              <small>From our hands to yours</small>
            </span>
          </div>
          <div>
            <ShieldCheck />
            <span>
              <strong>Quality, always</strong>
              <small>Chosen for freshness</small>
            </span>
          </div>
          <div>
            <Heart />
            <span>
              <strong>People first</strong>
              <small>Good food, thoughtful sourcing</small>
            </span>
          </div>
        </div>
      </section>
      <section className="section collection-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A LITTLE SOMETHING FOR DINNER</p>
              <h2>Today’s favourites</h2>
              <p className="section-intro">
                A few good reasons to make something delicious.
              </p>
            </div>
            <Link to="/shop" className="text-link">
              Shop all seafood <ArrowRight size={16} />
            </Link>
          </div>
          <ProductGrid products={products} />
        </div>
      </section>
      <section className="home-story">
        <div className="container home-story-inner">
          <div className="story-art">
            <img
              src="https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?auto=format&fit=crop&w=1100&q=85"
              alt="A lovingly prepared seafood meal"
              loading="lazy"
            />
            <span>
              THE GOOD STUFF
              <br />
              IS NEVER JUST THE FOOD
            </span>
          </div>
          <div className="home-story-copy">
            <p className="eyebrow">A NOTE FROM THE COAST</p>
            <h2>There’s a person behind every good meal.</h2>
            <p>
              For us, seafood is more than what’s on the plate. It’s the hands
              that bring it in, the care that keeps it fresh, and the people who
              gather around your table.
            </p>
            <Link to="/story" className="button button-outline">
              A little about us <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Shop() {
  const [searchParams] = useSearchParams();
  const pageSize = 12;
  const [products, setProducts] = useState([]),
    [categories, setCategories] = useState([]),
    [search, setSearch] = useState(searchParams.get("search") || ""),
    [sort, setSort] = useState("newest"),
    [category, setCategory] = useState(""),
    [page, setPage] = useState(1),
    [total, setTotal] = useState(null),
    [totalPages, setTotalPages] = useState(null),
    [hasNextPage, setHasNextPage] = useState(false),
    [loading, setLoading] = useState(true),
    [error, setError] = useState("");
  useEffect(() => {
    setSearch(searchParams.get("search") || "");
    setPage(1);
  }, [searchParams]);
  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    api
      .get("/products", {
        params: {
          search: search.trim() || undefined,
          sort,
          category: category || undefined,
          page,
          limit: pageSize,
        },
      })
      .then((response) => {
        if (!active) return;
        const data = response.data;
        const results = data.items || data.products || data.data || [];
        const resultTotal = data.total ?? data.pagination?.total ?? null;
        const pageCount = Number(
          data.totalPages ??
            data.pagination?.totalPages ??
            data.pages ??
            data.pagination?.pages ??
            (resultTotal == null ? 0 : Math.ceil(Number(resultTotal) / pageSize)),
        );
        setProducts(Array.isArray(results) ? results : []);
        setTotal(resultTotal == null ? null : Number(resultTotal));
        setTotalPages(pageCount > 0 ? pageCount : null);
        setHasNextPage(
          data.hasNextPage ??
            data.pagination?.hasNextPage ??
            (pageCount > 0 ? page < pageCount : results.length === pageSize),
        );
      })
      .catch((requestError) => {
        if (!active) return;
        setProducts([]);
        setTotal(0);
        setTotalPages(1);
        setHasNextPage(false);
        setError(
          requestError.response?.data?.message || "Could not load seafood right now.",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [search, sort, category, page]);
  useEffect(() => {
    let active = true;
    api
      .get("/categories")
      .then((response) => {
        if (!active) return;
        const categoryItems =
          response.data.items || response.data.categories || [];
        setCategories(Array.isArray(categoryItems) ? categoryItems : []);
      })
      .catch(() => {
        if (active) setCategories([]);
      });
    return () => {
      active = false;
    };
  }, []);
  return (
    <main className="section page-section">
      <div className="container">
        <div className="page-heading">
          <p className="eyebrow">THE AQUAMART SELECTION</p>
          <h1>Find your next favourite.</h1>
          <p>Something lovely from the sea, whatever’s on the menu.</p>
        </div>
        {/* <div className="shop-controls">
          <label className="search-box">
            <Search size={19} />
            <input
              aria-label="Search seafood"
              placeholder="Try salmon, prawns, crab..."
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
            />
          </label>
          <label className="sort-box">
            <span>Category</span>
            <select
              value={category}
              onChange={(event) => {
                setCategory(event.target.value);
                setPage(1);
              }}
            >
              <option value="">All categories</option>
              {categories.map((item) => (
                <option key={item._id} value={item._id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <label className="sort-box">
            <span>Sort by</span>
            <select
              value={sort}
              onChange={(event) => {
                setSort(event.target.value);
                setPage(1);
              }}
            >
              <option value="newest">Newest</option>
              <option value="price_asc">Price: low to high</option>
        {loading ? (
          <p className="mt-5 text-sm text-slate-500" role="status">
            Loading seafood…
          </p>
        ) : error ? (
          <p className="mt-5 text-sm text-red-700" role="alert">
            {error}
          </p>
        ) : (
          <ProductGrid products={products} />
        )}
        {!loading && !error && (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#e6e7df] pt-5">
            <p className="text-sm text-[#75817b]">
              {total == null
                ? `Page ${page}${totalPages ? ` of ${totalPages}` : ""}`
                : `${total} ${total === 1 ? "product" : "products"}${totalPages ? ` · Page ${page} of ${totalPages}` : ""}`}
            </p>
            <nav className="flex items-center gap-2" aria-label="Product pages">
              <button
                type="button"
                className="shop-page-button"
                disabled={page <= 1 || loading}
                onClick={() => setPage((current) => Math.max(1, current - 1))}
              >
                <ChevronLeft size={17} /> Previous
              </button>
              <span className="min-w-16 text-center text-sm font-bold text-[#173737]">
                {page}{totalPages ? ` / ${totalPages}` : ""}
              </span>
              <button
                type="button"
                className="shop-page-button"
                disabled={!hasNextPage || loading}
                onClick={() => setPage((current) => current + 1)}
              >
                Next <ChevronRight size={17} />
              </button>
            </nav>
          </div>
        )}
              <option value="name">Name A–Z</option>
            </select>
          </label>
        </div>
        <ProductGrid products={products} /> */}
        <div className="shop-controls">
  <label className="search-box">
    <Search size={19} />
    <input
      aria-label="Search seafood"
      placeholder="Try salmon, prawns, crab..."
      value={search}
      onChange={(event) => {
        setSearch(event.target.value);
        setPage(1);
      }}
    />
  </label>

  <label className="sort-box">
    <span>Category</span>
    <select
      value={category}
      onChange={(event) => {
        setCategory(event.target.value);
        setPage(1);
      }}
    >
      <option value="">All categories</option>
      {categories.map((item) => (
        <option key={item._id} value={item._id}>
          {item.name}
        </option>
      ))}
    </select>
  </label>

  <label className="sort-box">
    <span>Sort by</span>
    <select
      value={sort}
      onChange={(event) => {
        setSort(event.target.value);
        setPage(1);
      }}
    >
      <option value="newest">Newest</option>
      <option value="price_asc">Price: low to high</option>
      <option value="price_desc">Price: high to low</option>
      <option value="name">Name A–Z</option>
    </select>
  </label>
</div>

{/* Product list */}
{loading ? (
  <p className="mt-5 text-sm text-slate-500" role="status">
    Loading seafood…
  </p>
) : error ? (
  <p className="mt-5 text-sm text-red-700" role="alert">
    {error}
  </p>
) : (
  <ProductGrid products={products} />
)}

{/* Numbered pagination */}
{!loading && !error && products.length > 0 && (
  <div className="mt-10 flex flex-col items-center justify-between gap-5 border-t border-[#e6e7df] pt-6 sm:flex-row">
    <p className="text-sm text-[#75817b]">
      {total != null
        ? `Showing ${(page - 1) * pageSize + 1}–${Math.min(
            page * pageSize,
            total,
          )} of ${total} products`
        : `Page ${page}${totalPages ? ` of ${totalPages}` : ""}`}
    </p>

    <nav
      className="flex items-center gap-2"
      aria-label="Product pagination"
    >
      {/* Previous */}
      <button
        type="button"
        disabled={page <= 1 || loading}
        onClick={() => setPage((current) => Math.max(1, current - 1))}
        className="flex h-10 items-center gap-1.5 rounded-lg border border-[#dfe5df] px-3 text-sm font-medium text-[#173737] transition hover:border-[#173737] hover:bg-[#f2f6f2] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft size={16} />
        <span className="hidden sm:inline">Previous</span>
      </button>

      {/* Page numbers */}
      {totalPages &&
        Array.from({ length: totalPages }, (_, index) => index + 1)
          .filter(
            (number) =>
              number === 1 ||
              number === totalPages ||
              Math.abs(number - page) <= 1,
          )
          .map((number, index, visiblePages) => (
            <React.Fragment key={number}>
              {index > 0 && visiblePages[index - 1] !== number - 1 && (
                <span className="px-1 text-sm text-[#75817b]">…</span>
              )}

              <button
                type="button"
                onClick={() => setPage(number)}
                aria-label={`Go to page ${number}`}
                aria-current={page === number ? "page" : undefined}
                className={`flex h-10 min-w-10 items-center justify-center rounded-lg px-3 text-sm font-semibold transition ${
                  page === number
                    ? "bg-[#173737] text-white shadow-sm"
                    : "border border-[#dfe5df] text-[#173737] hover:border-[#173737] hover:bg-[#f2f6f2]"
                }`}
              >
                {number}
              </button>
            </React.Fragment>
          ))}

      {/* Next */}
      <button
        type="button"
        disabled={!hasNextPage || loading}
        onClick={() => setPage((current) => current + 1)}
        className="flex h-10 items-center gap-1.5 rounded-lg border border-[#dfe5df] px-3 text-sm font-medium text-[#173737] transition hover:border-[#173737] hover:bg-[#f2f6f2] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight size={16} />
      </button>
    </nav>
  </div>
)}
      </div>
    </main>
  );
}

function ProductDetail() {
  const { id } = useParams(),
    navigate = useNavigate(),
    { authenticated, refreshCart } = useStore();
  const [product, setProduct] = useState(null),
    [quantity, setQuantity] = useState(1),
    [adding, setAdding] = useState(false);
  useEffect(() => {
    api
      .get(`/products/${id}`)
      .then((response) => setProduct(response.data.item))
      .catch(() => toast.error("We couldn’t find that product."));
  }, [id]);
  async function addToCart() {
    if (!authenticated) {
      toast.info("Sign in to add this to your cart.");
      navigate("/login", { state: { from: `/product/${id}` } });
      return;
    }
    setAdding(true);
    try {
      await api.post("/cart", { productId: id, quantity });
      await refreshCart();
      toast.success(`${product.name} added to your cart.`);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Couldn’t add this item. Please try again.",
      );
    } finally {
      setAdding(false);
    }
  }
  if (!product)
    return (
      <main className="container page-loading">Loading today’s catch...</main>
    );
  return (
    <main className="section page-section">
      <div className="container">
        <Link
          to="/shop"
          className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-[#176c68] transition hover:text-[#123b3b]"
        >
          <ArrowLeft size={17} /> Back to seafood
        </Link>
        <div className="detail-grid">
          <div className="detail-image">
            <img src={product.image} alt={product.name} />
          </div>
          <div className="detail-copy">
            <p className="eyebrow">
              {product.category?.name || "FRESH FROM THE SEA"}
            </p>
            <h1>{product.name}</h1>
            <p className="detail-description">{product.description}</p>
            <strong className="detail-price">
              {money(product.price)} <small>per {product.unit}</small>
            </strong>
            <p
              className={`stock-note ${product.stock > 0 ? "in-stock" : "out-stock"}`}
            >
              {product.stock > 0
                ? "Available for your table"
                : "Currently unavailable"}
            </p>
            <div className="detail-actions">
              <div className="quantity-control">
                <button
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity(Math.max(0.5, quantity - 0.5))}
                >
                  <Minus size={16} />
                </button>
                <strong>{quantity}</strong>
                <button
                  aria-label="Increase quantity"
                  onClick={() => setQuantity(quantity + 0.5)}
                >
                  <Plus size={16} />
                </button>
              </div>
              <button
                className="button button-primary"
                disabled={!product.stock || adding}
                onClick={addToCart}
              >
                {adding ? "Adding..." : "Add to cart"}
                <ShoppingCart size={17} />
              </button>
            </div>
            <div className="detail-assurance">
              <Check size={16} /> Handled carefully, delivered fresh
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function Story() {
  return (
    <main className="story-page">
      <section className="story-hero">
        <div className="container story-hero-inner">
          <p className="eyebrow">AQUAMART, FROM THE BEGINNING</p>
          <h1>
            Good seafood.
            <br />
            <em>Good people.</em>
            <br />
            That’s the whole story.
          </h1>
          <p>
            We started AquaMart with a simple thought: buying seafood should
            feel as good as sharing it.
          </p>
          <a href="#our-way" className="story-scroll">
            A little more <ArrowRight size={16} />
          </a>
          <span className="story-stamp">
            A LITTLE
            <br />
            MORE HUMAN
            <br />
            BY THE SEA
          </span>
        </div>
      </section>
      <section id="our-way" className="story-body">
        <div className="container story-intro">
          <div>
            <p className="eyebrow">WHY WE’RE HERE</p>
            <h2>It starts with care.</h2>
          </div>
          <div>
            <p className="story-lead">
              The best meals aren’t complicated. They start with ingredients
              someone cared enough to get right.
            </p>
            <p>
              That’s the idea behind AquaMart. We bring together a thoughtful
              selection of seafood and make it easier to find something fresh
              for the people you love. No fuss, no mystery, just a better way to
              bring the coast to your kitchen.
            </p>
          </div>
        </div>
        <div className="container story-image-band">
          <img
            src="https://images.unsplash.com/photo-1501595091296-3aa970afb3f0?auto=format&fit=crop&w=1600&q=85"
            alt="A quiet view along the coast"
            loading="lazy"
          />
          <span>ROOTED IN THE COAST. MADE FOR HOME.</span>
        </div>
        <div className="container values-grid">
          <article>
            <span>01</span>
            <h3>Choose with care</h3>
            <p>
              We believe good sourcing is the beginning of a good meal. We keep
              quality and freshness at the centre of every choice.
            </p>
          </article>
          <article>
            <span>02</span>
            <h3>Keep it honest</h3>
            <p>
              Good food doesn’t need a grand story. We want shopping to feel
              straightforward, personal and easy to trust.
            </p>
          </article>
          <article>
            <span>03</span>
            <h3>Bring people together</h3>
            <p>
              A weeknight dinner or a table full of friends, the best part is
              always who you share it with.
            </p>
          </article>
        </div>
        <div className="story-closing">
          <div className="container">
            <p className="eyebrow">AQUAMART</p>
            <h2>
              Here’s to something
              <br />
              <em>good for dinner.</em>
            </h2>
            <Link to="/shop" className="button button-coral">
              See what’s fresh <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function Contact() {
  return (
    <main className="section page-section contact-page">
      <div className="container">
        <div className="page-heading">
          <p className="eyebrow">AQUAMART SUPPORT</p>
          <h1>Let’s talk seafood.</h1>
          <p>Reach our team by email or phone, or find our sample office address below.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <article className="border border-[#e6e7df] bg-white p-6">
            <span className="mb-5 grid h-11 w-11 place-items-center bg-[#dcebe3] text-[#176c68]"><Mail size={21} /></span>
            <p className="eyebrow">EMAIL</p>
            <h2 className="mt-2 text-xl font-bold text-[#173737]">Send us a note</h2>
            <a className="mt-3 inline-block text-sm font-semibold text-[#176c68] hover:underline" href="mailto:nkdavid861@gmail.com">nkdavid861@gmail.com</a>
          </article>
          <article className="border border-[#e6e7df] bg-white p-6">
            <span className="mb-5 grid h-11 w-11 place-items-center bg-[#dcebe3] text-[#176c68]"><Phone size={21} /></span>
            <p className="eyebrow">PHONE</p>
            <h2 className="mt-2 text-xl font-bold text-[#173737]">Call our team</h2>
            <a className="mt-3 inline-block text-sm font-semibold text-[#176c68] hover:underline" href="tel:+919025102806">+91 90251 02806</a>
          </article>
          <article className="border border-[#e6e7df] bg-white p-6">
            <span className="mb-5 grid h-11 w-11 place-items-center bg-[#dcebe3] text-[#176c68]"><MapPin size={21} /></span>
            <p className="eyebrow">SAMPLE ADDRESS</p>
            <h2 className="mt-2 text-xl font-bold text-[#173737]">Visit AquaMart</h2>
            <address className="mt-3 text-sm not-italic leading-6 text-[#687973]">
              24 Marina Road<br />
              Fort Kochi, Kerala 682001<br />
              India
            </address>
          </article>
        </div>
      </div>
    </main>
  );
}

function Auth({ register = false }) {
  const navigate = useNavigate(),
    location = useLocation(),
    { setAuthenticated, setUser, refreshCart } = useStore();
  const [form, setForm] = useState({
      name: "",
      email: "",
      password: "",
      phone: "",
    }),
    [submitting, setSubmitting] = useState(false);
  async function submit(event) {
    event.preventDefault();
    setSubmitting(true);
    try {
      const response = await api.post(
        `/auth/${register ? "register" : "login"}`,
        form,
      );
      const responseUser =
        response.data.user ||
        response.data.profile ||
        response.data.data?.user ||
        {};
      const customer = {
        id: responseUser._id || "",
        name: responseUser.name || form.name || "",
        email: responseUser.email || form.email,
        mobile:
          responseUser.mobile ||
          responseUser.phone ||
          responseUser.phoneNumber ||
          form.phone ||
          "",
        role: responseUser.role || "",
        accountType: responseUser.accountType || "",
        lastLogin: responseUser.lastLogin || "",
        mustChangePassword: Boolean(responseUser.mustChangePassword),
      };
      localStorage.setItem(
        "aquamart_token",
        response.data.token || response.data.data?.token || "",
      );
      localStorage.setItem("aquamart_user", JSON.stringify(customer));
      localStorage.setItem("aquamart_email", customer.email);
      setUser(customer);
      setAuthenticated(true);
      await refreshCart();
      toast.success(register ? "Welcome to AquaMart." : "Welcome back.");
      navigate(
        customer.role === "admin"
          ? "/admin"
          : location.state?.from || "/shop",
        { replace: true },
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "We couldn’t sign you in. Check your details and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }
  return (
    <main className="auth-page">
      <motion.div
        className="auth-panel"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="auth-aside">
          <span className="auth-art-mark">
            <Fish size={32} />
          </span>
          <p className="eyebrow">A PLACE AT THE TABLE</p>
          <h2>
            {register ? "Make yourself at home." : "Good to have you back."}
          </h2>
          <p>Your next favourite meal is only a few steps away.</p>
          <Waves className="auth-wave" size={120} />
        </div>
        <div className="auth-form">
          <p className="eyebrow">
            {register ? "JOIN AQUAMART" : "YOUR AQUAMART ACCOUNT"}
          </p>
          <h1>{register ? "Let’s get started." : "Welcome back."}</h1>
          <p className="auth-subtitle">
            {register
              ? "A few details and you’re all set."
              : "Sign in to pick up where you left off."}
          </p>
          <form onSubmit={submit}>
            {register && (
              <label>
                Full name
                <input
                  className="input"
                  placeholder="Your name"
                  required
                  value={form.name}
                  onChange={(event) =>
                    setForm({ ...form, name: event.target.value })
                  }
                />
              </label>
            )}
            <label>
              Email address
              <input
                className="input"
                type="email"
                placeholder="you@example.com"
                required
                value={form.email}
                onChange={(event) =>
                  setForm({ ...form, email: event.target.value })
                }
              />
            </label>
            {register && (
              <label>
                Phone <span className="optional-label">(optional)</span>
                <input
                  className="input"
                  type="tel"
                  placeholder="Your phone number"
                  value={form.phone}
                  onChange={(event) =>
                    setForm({ ...form, phone: event.target.value })
                  }
                />
              </label>
            )}
            <label>
              Password
              <input
                className="input"
                type="password"
                minLength="8"
                placeholder="At least 8 characters"
                required
                value={form.password}
                onChange={(event) =>
                  setForm({ ...form, password: event.target.value })
                }
              />
            </label>
            <button
              className="button button-primary auth-submit"
              disabled={submitting}
            >
              {submitting
                ? "One moment..."
                : register
                  ? "Create account"
                  : "Sign in"}
              <ArrowRight size={17} />
            </button>
          </form>
          <p className="auth-switch">
            {register ? "Already have an account?" : "New to AquaMart?"}{" "}
            <Link to={register ? "/login" : "/register"}>
              {register ? "Sign in" : "Create an account"}
            </Link>
          </p>
        </div>
      </motion.div>
    </main>
  );
}

function Account() {
  const { setAuthenticated, setCartCount, user, setUser } = useStore(),
    navigate = useNavigate();
  function signOut() {
    localStorage.removeItem("aquamart_token");
    localStorage.removeItem("aquamart_email");
    localStorage.removeItem("aquamart_user");
    setAuthenticated(false);
    setCartCount(0);
    setUser(null);
    toast.success("You’ve been signed out.");
    navigate("/");
  }
  return (
    <main className="section page-section">
      <div className="container account-panel">
        <span className="account-avatar">
          <User size={24} />
        </span>
        <p className="eyebrow">YOUR AQUAMART</p>
        <h1>{user?.name ? `Hello, ${user.name}.` : "Your account."}</h1>
        <p className="account-intro">
          Your customer details, all in one place.
        </p>
        <div className="profile-details">
          <div>
            <span className="profile-icon">
              <User size={17} />
            </span>
            <span>
              <small>Full name</small>
              <strong>{user?.name || "Not provided"}</strong>
            </span>
          </div>
          <div>
            <span className="profile-icon">
              <Mail size={17} />
            </span>
            <span>
              <small>Email address</small>
              <strong>{user?.email || "Not provided"}</strong>
            </span>
          </div>
          <div>
            <span className="profile-icon">
              <Phone size={17} />
            </span>
            <span>
              <small>Phone number</small>
              <strong>{user?.mobile || "Not provided"}</strong>
            </span>
          </div>
        </div>
        <div className="account-links">
          <Link to="/cart">
            View your cart <ArrowRight size={16} />
          </Link>
          <Link to="/shop">
            Keep shopping <ArrowRight size={16} />
          </Link>
        </div>
        <button className="button button-outline" onClick={signOut}>
          Sign out <X size={16} />
        </button>
      </div>
    </main>
  );
}

function Cart() {
  const { authenticated, refreshCart, setCartCount } = useStore(),
    [cart, setCart] = useState(null),
    [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!authenticated) {
      setLoading(false);
      return;
    }
    api
      .get("/cart")
      .then((response) => setCart(response.data.cart))
      .catch((error) =>
        toast.error(
          error.response?.data?.message || "Couldn’t load your cart.",
        ),
      )
      .finally(() => setLoading(false));
  }, [authenticated]);
  async function removeItem(itemId) {
    try {
      await api.delete(`/cart/${itemId}`);
      const response = await api.get("/cart");
      setCart(response.data.cart);
      await refreshCart();
      toast.success("Item removed from your cart.");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Couldn’t remove that item.",
      );
    }
  }
  const items = cart?.items || [];
  useEffect(() => {
    if (cart) setCartCount(cartProductCount(cart));
  }, [cart, setCartCount]);
  if (loading)
    return <main className="container page-loading">Loading your cart...</main>;
  return (
    <main className="section page-section">
      <div className="container cart-page">
        <div className="page-heading">
          <p className="eyebrow">A GOOD MEAL IS TAKING SHAPE</p>
          <h1>Your cart.</h1>
        </div>
        {!authenticated ? (
          <div className="empty-state">
            <ShoppingCart size={30} />
            <h3>Your cart is waiting for you</h3>
            <p>Sign in to see what you’ve picked out.</p>
            <Link className="button button-primary" to="/login">
              Sign in <ArrowRight size={16} />
            </Link>
          </div>
        ) : items.length ? (
          <div className="cart-layout">
            <div className="cart-items">
              {items.map((item) => (
                <article key={item._id} className="cart-item">
                  <img
                    src={item.product?.image}
                    alt={item.product?.name || "Seafood"}
                  />
                  <div className="cart-item-info">
                    <p className="eyebrow">
                      {item.product?.category?.name || "FRESH SEAFOOD"}
                    </p>
                    <h2>{item.product?.name}</h2>
                    <p>
                      {item.quantity} × {money(item.product?.price)} /{" "}
                      {item.product?.unit}
                    </p>
                  </div>
                  <button
                    className="remove-button"
                    onClick={() => removeItem(item._id)}
                    aria-label={`Remove ${item.product?.name || "item"}`}
                  >
                    <X size={18} />
                  </button>
                </article>
              ))}
            </div>
            <aside className="cart-summary">
              <p className="eyebrow">YOUR SELECTION</p>
              <h2>
                {items.length} {items.length === 1 ? "item" : "items"}
              </h2>
              <p>Delivery and final total are confirmed at checkout.</p>
              <Link className="button button-primary" to="/checkout">
                Continue to checkout <ArrowRight size={17} />
              </Link>
              <Link to="/shop" className="summary-back">
                Keep browsing
              </Link>
            </aside>
          </div>
        ) : (
          <div className="empty-state">
            <ShoppingCart size={30} />
            <h3>Nothing in your cart just yet</h3>
            <p>There’s plenty of good stuff waiting in the shop.</p>
            <Link className="button button-primary" to="/shop">
              Explore the catch <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

function Checkout() {
  const [address, setAddress] = useState({
      name: "",
      phone: "",
      line1: "",
      line2: "",
      city: "",
      state: "Tamil Nadu",
      pincode: "",
    }),
    [submitting, setSubmitting] = useState(false);
  async function submit(event) {
    event.preventDefault();
    setSubmitting(true);
    try {
      const orderResponse = await api.post("/orders", { address });
      const order = orderResponse.data.order;
      const paymentResponse = await api.post("/payments/create-order", {
        orderId: order._id,
      });
      const payment = paymentResponse.data;
      if (!window.Razorpay)
        await new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src = "https://checkout.razorpay.com/v1/checkout.js";
          script.onload = resolve;
          script.onerror = reject;
          document.body.appendChild(script);
        });
      const checkout = new window.Razorpay({
        key: payment.keyId,
        amount: payment.razorpayOrder.amount,
        currency: payment.razorpayOrder.currency,
        name: "AquaMart",
        description: `Order ${order.orderRef}`,
        order_id: payment.razorpayOrder.id,
        handler: async (response) => {
          try {
            const verified = await api.post("/payments/verify", {
              orderId: order._id,
              ...response,
            });
            toast.success(
              `Payment successful. Order ${verified.data.order.orderRef} confirmed.`,
            );
          } catch (error) {
            toast.error(
              error.response?.data?.message ||
                "Payment verification failed. Please contact support with your payment reference.",
            );
          }
        },
        modal: {
          ondismiss: () =>
            toast.info("Payment window closed. Your order remains unpaid."),
        },
      });
      checkout.on("payment.failed", async (response) => {
        try {
          await api.post("/payments/failed", { orderId: order._id });
        } catch {}
        toast.error(
          response.error?.description || "Payment failed. Please try again.",
        );
      });
      checkout.open();
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Checkout failed. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }
  return (
    <main className="section page-section">
      <div className="container checkout-page">
        <div className="page-heading">
          <p className="eyebrow">ALMOST AT YOUR DOOR</p>
          <h1>Delivery details.</h1>
          <p>Where should we bring the good stuff?</p>
        </div>
        <form className="checkout-form" onSubmit={submit}>
          <div className="form-grid">
            {Object.entries(address).map(([field, value]) => (
              <label
                key={field}
                className={
                  field === "line1" || field === "line2" ? "wide-field" : ""
                }
              >
                {field === "line1"
                  ? "Address"
                  : field === "pincode"
                    ? "PIN code"
                    : field.charAt(0).toUpperCase() + field.slice(1)}
                <input
                  className="input"
                  required={field !== "line2"}
                  value={value}
                  onChange={(event) =>
                    setAddress({ ...address, [field]: event.target.value })
                  }
                />
              </label>
            ))}
          </div>
          <button className="button button-primary" disabled={submitting}>
            {submitting
              ? "Preparing checkout..."
              : "Continue to secure payment"}
            <ArrowRight size={17} />
          </button>
          <p className="secure-note">
            <ShieldCheck size={15} /> Secure payment powered by Razorpay
          </p>
        </form>
      </div>
    </main>
  );
}

function NotFound() {
  return (
    <main className="empty-state not-found">
      <Fish size={32} />
      <h1>We lost our way to that page.</h1>
      <p>Let’s get you back to something fresh.</p>
      <Link className="button button-primary" to="/">
        Back to AquaMart <ArrowRight size={16} />
      </Link>
    </main>
  );
}

function AdminRoute() {
  const {
    authenticated,
    user,
    setAuthenticated,
    setUser,
    setCartCount,
  } = useStore();
  if (!authenticated)
    return <Navigate to="/login" state={{ from: "/admin" }} replace />;
  if (user?.role !== "admin") return <Navigate to="/" replace />;
  function signOut() {
    localStorage.removeItem("aquamart_token");
    localStorage.removeItem("aquamart_email");
    localStorage.removeItem("aquamart_user");
    setAuthenticated(false);
    setUser(null);
    setCartCount(0);
  }
  return <AdminApp logout={signOut} />;
}

export default function App() {
  const [authenticated, setAuthenticated] = useState(() =>
      Boolean(localStorage.getItem("aquamart_token")),
    ),
    [cartCount, setCartCount] = useState(0),
    [user, setUser] = useState(readStoredUser);
  async function refreshCart() {
    if (!localStorage.getItem("aquamart_token")) {
      setCartCount(0);
      return;
    }
    try {
      const response = await api.get("/cart");
      setCartCount(cartProductCount(response.data.cart));
    } catch {
      setCartCount(0);
    }
  }
  useEffect(() => {
    if (authenticated) refreshCart();
    else setCartCount(0);
  }, [authenticated]);
  useEffect(() => {
    function handleImageError(event) {
      if (event.target instanceof HTMLImageElement)
        recoverImage({ currentTarget: event.target });
    }
    document.addEventListener("error", handleImageError, true);
    return () => document.removeEventListener("error", handleImageError, true);
  }, []);
  const isAdminPath = useLocation().pathname.startsWith("/admin");
  const store = {
    authenticated,
    setAuthenticated,
    cartCount,
    setCartCount,
    refreshCart,
    user,
    setUser,
  };
  return (
    <StoreContext.Provider value={store}>
      {!isAdminPath && <Header />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/story" element={<Story />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/register" element={<Auth register />} />
        <Route path="/account" element={<Account />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route
          path="/admin/*"
          element={<AdminRoute />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
      {!isAdminPath && <Footer />}
      <ToastContainer
        position="top-right"
        autoClose={3200}
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        theme="light"
      />
    </StoreContext.Provider>
  );
}
