import { Carousel, Nav, Navbar, NavDropdown } from "react-bootstrap";
import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route as RouteElement,
  Link,
} from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import DestinationList from "./DestinationList";
import DestinationDetail from "./DestinationDetail";
import ContactForm from "./ContactForm";

const App = () => {
  return (
    <Router>
      <div>
        <Navbar className="custom-navbar" expand="lg">
          <Navbar.Brand className="brand-heading">
            INCREDIBLE INDIA
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ml-auto">
              <Link to="/" className="nav-link">
                Home
              </Link>
              <Link to="/contact" className="nav-link">
                Contact
              </Link>
              <NavDropdown title="Explore" id="basic-nav-dropdown">
                <Link to="/travel" className="dropdown-item">
                  Travel
                </Link>
                <Link to="/destinations" className="dropdown-item">
                  Destinations
                </Link>
                <Link to="/experience" className="dropdown-item">
                  Experience
                </Link>
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>
        </Navbar>

        <Carousel slide={true} className="custom-carousel">
          <Carousel.Item interval={100}>
            <img
              className="d-block w-100 carousel-image"
              src="https://media.geeksforgeeks.org/wp-content/uploads/20240105125520/1st.jpg"
              alt="First slide"
            />
          </Carousel.Item>
          <Carousel.Item>
            <img
              className="d-block w-100 carousel-image"
              src="https://media.geeksforgeeks.org/wp-content/uploads/20240105125527/2nd.jpg"
              alt="Second slide"
            />
          </Carousel.Item>
          <Carousel.Item>
            <img
              className="d-block w-100 carousel-image"
              src="https://media.geeksforgeeks.org/wp-content/uploads/20240105125534/3rd.jpg"
              alt="Third slide"
            />
          </Carousel.Item>
          <Carousel.Item>
            <img
              className="d-block w-100 carousel-image"
              src="https://media.geeksforgeeks.org/wp-content/uploads/20240105125539/4th.jpg"
              alt="Fourth slide"
            />
          </Carousel.Item>
        </Carousel>

        <Routes>
          <RouteElement path="/" element={<DestinationList />} />
          <RouteElement
            path="/destination/:id"
            element={<DestinationDetail />}
          />
          <RouteElement path="/contact" element={<ContactForm />} />
          {/* <RouteElement path="/travel" element={ } /> */}
          {/* <RouteElement path="/destinations" element={ } /> */}
          {/* <RouteElement path="/experience" element={ } /> */}
        </Routes>

        <div className="custom-footer">
          <div className="footer-section">
            <h3>Connect with us</h3>
            <ul className="social-links">
              <li>
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href="https://twitter.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Twitter
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Contact us</h3>
            <p>Email: contact@incredibleindia.com</p>
            <p>Phone: +91 123 456 7890</p>
          </div>
          <div className="footer-section">
            <h3>Newsletter</h3>
            <p>Subscribe to our newsletter for updates and offers</p>
            <form>
              <input type="email" placeholder="Your email" />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </div>
    </Router>
  );
};

export default App;
