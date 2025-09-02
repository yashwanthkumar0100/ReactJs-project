// Task26.jsx
import React, { useEffect, useState } from "react";
import Header from "../componets/Header";
import {
  Routes,
  Route,
  Link,
  useParams,
  useNavigate,
} from "react-router-dom";
import {
  Container,
  Navbar,
  Nav,
  Carousel,
  Form,
  Button,
  Modal,
} from "react-bootstrap";

// Home Page
function Home() {
  return (
    <Container className="py-4">
      <h1>Welcome to Task 26 Movie App</h1>
      <p>Explore movies, meet our team, and contact us with ease!</p>
    </Container>
  );
}

// About Page
function About() {
  const team = [
    {
      name: "Alice",
      role: "Developer",
      img: "https://randomuser.me/api/portraits/women/1.jpg",
    },
    {
      name: "Bob",
      role: "Designer",
      img: "https://randomuser.me/api/portraits/men/2.jpg",
    },
    {
      name: "Charlie",
      role: "Manager",
      img: "https://randomuser.me/api/portraits/men/3.jpg",
    },
  ];

  return (
    <Container className="py-4">
      <h1>About Our Team</h1>
      <Carousel className="my-4">
        {team.map((member, index) => (
          <Carousel.Item key={index}>
            <div className="text-center">
              <img
                src={member.img}
                alt={member.name}
                className="rounded-circle"
                style={{ width: "200px", height: "200px", objectFit: "cover" }}
              />
              <Carousel.Caption>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </Carousel.Caption>
            </div>
          </Carousel.Item>
        ))}
      </Carousel>
      <p>We are a passionate team dedicated to building amazing movie experiences.</p>
    </Container>
  );
}

// Contact Page
function Contact() {
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    setShow(true);
  };

  const handleClose = () => setShow(false);

  return (
    <Container className="py-4">
      <h1>Contact Us</h1>
      <Form onSubmit={handleSubmit} style={{ maxWidth: "500px" }}>
        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Label>Message</Form.Label>
          <Form.Control
            required
            as="textarea"
            rows={3}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
          />
        </Form.Group>
        <Button type="submit">Submit</Button>
      </Form>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Form Submitted</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p><strong>Name:</strong> {form.name}</p>
          <p><strong>Email:</strong> {form.email}</p>
          <p><strong>Message:</strong> {form.message}</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>Close</Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

// Movies Page
function Movies() {
  const [movies, setMovies] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://api.sampleapis.com/movies/action")
      .then((res) => res.json())
      .then((data) => setMovies(data))
      .catch(console.error);
  }, []);

  return (
    <Container className="py-4">
      <h1>Movies</h1>
      <div className="d-flex flex-wrap gap-3">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="card"
            style={{ width: "12rem", cursor: "pointer" }}
            onClick={() => navigate(`/Task26/movies/${movie.id}`)}
          >
            <img
              src={movie.poster || "https://via.placeholder.com/150"}
              className="card-img-top"
              alt={movie.title}
              style={{ height: "180px", objectFit: "cover" }}
            />
            <div className="card-body">
              <h6 className="card-title">{movie.title}</h6>
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}

// Movie Detail Page
function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`https://api.sampleapis.com/movies/action/${id}`)
      .then((res) => res.json())
      .then((data) => setMovie(data))
      .catch(console.error);
  }, [id]);

  if (!movie) return <Container className="py-4"><p>Loading...</p></Container>;

  return (
    <Container className="py-4">
      <h1>{movie.title}</h1>
      <img
        src={movie.poster || "https://via.placeholder.com/300"}
        alt={movie.title}
        className="img-fluid mb-3"
        style={{ maxHeight: "400px" }}
      />
      <p><strong>Year:</strong> {movie.year}</p>
      <p><strong>Genres:</strong> {movie.genres?.join(", ")}</p>
      <p><strong>Description:</strong> {movie.plot || "No description available."}</p>
      <Link to="/Task26/movies" className="btn btn-secondary">Back to Movies</Link>
    </Container>
  );
}

// Main Task26 Layout
function Task26() {
  return (
    <Container fluid className="px-0">
      <Navbar bg="light" expand="lg">
        <Container>
          <Navbar.Brand as={Link} to="/Task26">Task26 App</Navbar.Brand>
          <Navbar.Toggle />
          <Navbar.Collapse>
            <Nav className="ms-auto">
              <Nav.Link as={Link} to="/Task26">Home</Nav.Link>
              <Nav.Link as={Link} to="/Task26/about">About</Nav.Link>
              <Nav.Link as={Link} to="/Task26/contact">Contact</Nav.Link>
              <Nav.Link as={Link} to="/Task26/movies">Movies</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/movies/:id" element={<MovieDetail />} />
      </Routes>
    </Container>
  );
}

export default Task26;
