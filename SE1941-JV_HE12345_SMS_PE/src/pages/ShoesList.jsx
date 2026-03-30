import React, { useEffect, useState } from "react";
import { Button, Col, Container, Form, Row, Table } from "react-bootstrap";
import axiosClient from "../utils/axiosClient";
import CustomPagination from "./CustomPagination";
import { Link } from "react-router-dom";
import { Modal } from "react-bootstrap";
import fpt from "../assets/fpt.png";

const ShoesList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchData, setSearchData] = useState({
    name: "",
    category: "",
  });
  const [shoesList, setShoesList] = useState([]);
  const [categories, setCategories] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [query, setQuery] = useState({
    name: "",
    category: "",
  });
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [shoesToDelete, setShoesToDelete] = useState(null);
  const currentSize = shoesList.length;

  const fetchShoesData = async (currentPage, searchData) => {
    try {
      const response = await axiosClient.get("/api/shoes/search", {
        params: {
          name: searchData.name === "" ? null : searchData.name,
          category: searchData.category === "" ? null : searchData.category,
          page: currentPage - 1,
          size: 3,
          sortBy: "shoesName",
          direction: "asc",
        },
      });

      const resData = response.data;

      setShoesList(resData.content);
      setTotalPages(resData.totalPages);
      setTotalElements(resData.totalElements);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const fetchShoes = async () => {
      await fetchShoesData(currentPage, searchData);
    };

    fetchShoes();
  }, [currentPage, searchData]);

  useEffect(() => {
    const fetCategories = async () => {
      try {
        const response = await axiosClient.get("/api/categories");

        setCategories(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetCategories();
  }, []);

  const onPageChange = (number) => {
    setSearchData(query);
    setCurrentPage(number);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setCurrentPage(1);
    setSearchData(query);
  };

  const handleDelete = (shoes) => {
    setShoesToDelete(shoes);
    setShowConfirmDelete(true);
  };

  const confirmDelete = async () => {
    try {
      await axiosClient.delete("/api/shoes/" + shoesToDelete.shoesId);
      setShowConfirmDelete(false);
      setShoesToDelete(null);
      fetchShoesData(currentPage, searchData);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <Container className="border-1 mt-4">
      <Row className="mt-4 mb-4 border-1">
        <Col>
          <img
            src={fpt}
            alt="FPT Logo"
            style={{ width: "100%", maxHeight: "50px", objectFit: "contain" }}
          />
        </Col>
        <Col md={10} className="d-flex justify-content-end">
          {new Date().toLocaleDateString()}
        </Col>
      </Row>
      <Row>
        <Col md={12}>
          <h4>Shoes List</h4>
          <Form className="mx-5" onSubmit={handleSubmit}>
            <Row className="mt-5">
              <Col md={2}>Category:</Col>
              <Col md={5}>
                <Form.Select
                  onChange={(e) => {
                    setQuery({ ...query, category: e.target.value });
                  }}
                  value={query.category}
                >
                  <option value=""></option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.categoryName}>
                      {c.categoryName}
                    </option>
                  ))}
                </Form.Select>
              </Col>
            </Row>
            <Row className="mt-3">
              <Col md={2}>Shoes Name:</Col>
              <Col md={8}>
                <Form.Control
                  name="name"
                  value={query.name}
                  onChange={(e) => {
                    setQuery({ ...query, name: e.target.value });
                  }}
                ></Form.Control>
              </Col>
              <Col md={2}>
                <Button
                  type="submit"
                  variant="outline-secondary"
                  className="mx-2"
                >
                  Filter
                </Button>
                <Button type="button" variant="outline-secondary" as={Link} to={`/shoes/add`}>
                  Add New
                </Button>
              </Col>
            </Row>
          </Form>

          <hr />
          <h4>Shoes List</h4>
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>#</th>
                <th>Shoes Name</th>
                <th>Category</th>
                <th>Manufacturer</th>
                <th>Price (đ)</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {shoesList.length === 0 ? (
                <tr>
                  <td>No records found!</td>
                </tr>
              ) : (
                shoesList.map((s, index) => (
                  <tr key={s.shoesId}>
                    <td>{index + 1}</td>
                    <td>{s.shoesName}</td>
                    <td>{s.categoryName}</td>
                    <td>{s.manufacturer}</td>
                    <td>{s.price}</td>
                    <td>
                      <Button
                        variant="link"
                        className="mx-3 p-0"
                        onClick={() => handleDelete(s)}
                      >
                        Delete
                      </Button>
                      <Link to={`/shoes/detail/${s.shoesId}`}>View</Link>

                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </Col>
        <Col md={6}>
          <div>
            {currentSize} of {totalElements} records
          </div>
        </Col>
        <Col md={6} className="d-flex justify-content-end">
          <CustomPagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={onPageChange}
          />
        </Col>
      </Row>
      <Modal show={showConfirmDelete} onHide={() => setShowConfirmDelete(false)} centered>
        <Modal.Header>
          <Modal.Title>Confirmation</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          Are you sure you want to delete shoes "{shoesToDelete?.shoesName}"?
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={confirmDelete}>
            Yes
          </Button>

          <Button variant="light" onClick={() => setShowConfirmDelete(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>

  );
};

export default ShoesList;
