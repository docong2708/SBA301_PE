import React, { useEffect, useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import axiosClient from "../utils/axiosClient";



const AddNewShoes = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [errors, setErrors] = useState({});   // validation errors for form fields

  const [form, setForm] = useState({   // form data state
    name: "",
    price: "",
    manufacturer: "",
    productionDate: "",
    importDate: "",
    category: "",
 //   categories: [],    //use for checkbox group
  });

  useEffect(() => {    // Fetch categories for dropdown
    const fetCategories = async () => {
      try {
        const response = await axiosClient.get("/api/categories");

        setCategories(response.data?.content || response.data || []);
      } catch (error) {
        console.log(error);
      }
    };

    fetCategories();
  }, []);

  // Check duplicate name

  const checkDuplicateName = async (name) => { // Call API to check if shoes name already exists
    try {
      const response = await axiosClient.get("/api/shoes/search", {
        params: {
          name: name,
          page: 0,
          size: 1,
        },
      });

      return response.data.content.length > 0;
    } catch (error) {
      console.log(error);
      return false;
    }
  };

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!(await validateForm())) return;

    try {
      const payload = {
        shoesName: form.name.trim(),
        price: Number(form.price),
        manufacturer: form.manufacturer.trim(),
        productionDate: form.productionDate,
        importDate: form.importDate || null,
        categoryId: form.category,
//        categories: form.categories,   //use for checkbox group
      };

      await axiosClient.post("/api/shoes", payload);

      alert("Created new shoes successfully");

      navigate("/");
    } catch (error) {
      console.log(error);
      alert(error.response?.data?.message || "Error!");
    }
  };


  //handle checkbox change for categories (if using checkbox group instead of dropdown)
  // const handleCategoryChange = (e) => {
  //   const { value, checked } = e.target;
  //   setForm((prev) => {
  //     const newCategories = checked
  //       ? [...prev.categories, value]
  //       : prev.categories.filter((c) => c !== value);
  //     return { ...prev, categories: newCategories };
  //   });
  // };

  //validate form data before submit

  const validateForm = async () => {
    let newErrors = {};

    if (!form.name) {
      newErrors.name = "Shoes name is required";
    } else {
      const isDuplicate = await checkDuplicateName(form.name.trim());

      if (isDuplicate) {
        newErrors.name = "Shoes name already exists";
      }
    }

    if (!form.price) {
      newErrors.price = "Price is required";
    } else if (isNaN(form.price)) {
      newErrors.price = "Price must be a number";
    } else if (Number(form.price) <= 0 || Number(form.price) >= 10000) {
      newErrors.price = "Price must be > 0 and < 10000";
    }

    if (!form.manufacturer) {
      newErrors.manufacturer = "Manufacturer is required";
    }

    if (!form.productionDate) {
      newErrors.productionDate = "Production date is required";
    }

    if (!form.importDate) {
      newErrors.importDate = "Import date is required";
    }

    if (!form.category) {
      newErrors.category = "Category is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  return (
    <Container className="mt-3" style={{ border: "1px solid black" }}>
      {/* HEADER */}
      <Row style={{ borderBottom: "1px solid black", padding: "10px" }}>
        <Col md={2}>
          <strong>Logo</strong>
        </Col>
        <Col md={10} className="text-end">
          Date: {new Date().toLocaleDateString("vi-VN")}
        </Col>
      </Row>

      {/* TITLE */}
      <Row className="mt-3">
        <Col>
          <h5><strong>Add New Shoes</strong></h5>
        </Col>
      </Row>

      {/* FORM */}
      <Form onSubmit={handleSubmit}>
        <Row className="mt-4 align-items-center">
          <Col md={2}>Shoes name:</Col>
          <Col md={6}>
            <Form.Control
              name="name"
              value={form.name}
              onChange={handleChange}
              isInvalid={!!errors.name}
            />
            <Form.Control.Feedback type="invalid">
              {errors.name}
            </Form.Control.Feedback>
          </Col>
        </Row>

        <Row className="mt-4 align-items-center">
          <Col md={2}>Price:</Col>
          <Col md={3}>
            <Form.Control
              name="price"
              value={form.price}
              onChange={handleChange}
              isInvalid={!!errors.price}
            />
            <Form.Control.Feedback type="invalid">
              {errors.price}
            </Form.Control.Feedback>
          </Col>
        </Row>

        <Row className="mt-4 align-items-center">
          <Col md={2}>Manufacture:</Col>
          <Col md={6}>
            <Form.Control
              name="manufacturer"
              value={form.manufacturer}
              onChange={handleChange}
              isInvalid={!!errors.manufacturer}
            />
            <Form.Control.Feedback type="invalid">
              {errors.manufacturer}
            </Form.Control.Feedback>
          </Col>
        </Row>

        <Row className="mt-4 align-items-center">
          <Col md={2}>Production Date:</Col>
          <Col md={3}>
            <Form.Control
              type="date"
              name="productionDate"
              value={form.productionDate}
              onChange={handleChange}
              isInvalid={!!errors.productionDate}
            />
            <Form.Control.Feedback type="invalid">
              {errors.productionDate}
            </Form.Control.Feedback>
          </Col>

          <Col md={2}>Import Date:</Col>
          <Col md={3}>
            <Form.Control
              type="date"
              name="importDate"
              value={form.importDate}
              onChange={handleChange}
              isInvalid={!!errors.importDate}
            />
            <Form.Control.Feedback type="invalid">
              {errors.importDate}
            </Form.Control.Feedback>
          </Col>
        </Row>

        <Row className="mt-4 align-items-center">
          <Col md={2}>Category:</Col>
          <Col md={3}>
            <Form.Select
              name="category"
              value={form.category}
              onChange={handleChange}
              isInvalid={!!errors.category}
            >
              <option value=""></option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.categoryName}
                </option>
              ))}
            </Form.Select>
            <Form.Control.Feedback type="invalid">
              {errors.category}
            </Form.Control.Feedback>
          </Col>
        </Row>

        {/* <Row className="mt-4 align-items-start">
          <Col md={2}>Category:</Col>
          <Col md={6}>
            {categories.map((c) => (
              <Form.Check
                key={c.id}
                type="checkbox"
                label={c.categoryName}
                value={c.id} // 🔥 nên dùng id
                checked={form.categories?.includes(String(c.id))}
                onChange={handleCategoryChange}
              />
            ))}

            {errors.category && (
              <div className="text-danger">{errors.category}</div>
            )}
          </Col>
        </Row> */}

        {/* BUTTON */}
        <Row className="mt-5 mb-4">
          <Col md={{ span: 6, offset: 2 }}>
            <Button type="submit" variant="outline-dark">
              Save
            </Button>

            <Button
              variant="primary"
              className="mx-3"
              onClick={() => navigate(-1)}
            >
              Back
            </Button>
          </Col>
        </Row>
      </Form>

      {/* FOOTER */}
      <Row style={{ borderTop: "1px solid black", padding: "10px" }}>
        <Col>@Copyright 2026</Col>
      </Row>
    </Container>
  );
};

export default AddNewShoes;