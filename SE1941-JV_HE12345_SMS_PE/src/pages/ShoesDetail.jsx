import React, { useEffect, useState } from 'react'
import { Container, Row, Col, Button } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import axiosClient from '../utils/axiosClient';

const ShoesDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [shoes, setShoes] = useState({}); 
  const formatDate = (date) => {
  return new Date(date).toLocaleDateString("vi-VN");
};

  const fetchShoesDetail = async () => {
    try {
      const response = await axiosClient.get("/api/shoes/" + id);

      const resData = response.data;

      setShoes(resData);
     
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if(id) {
      fetchShoesDetail();
    }
  }, [id]);  

  return (
    <Container className="mt-4">
      <div style={{ border: "1px solid black", padding: "20px" }}>
        {/* Title */}
        <h5 style={{ fontWeight: "bold" }}>VIEW DETAILS</h5>

        {/* Content */}
        <Row className="mt-4">
          <Col md={4}></Col>

          <Col md={8}>
            <p>
              <strong>Shoes Name:</strong> {shoes.shoesName}
            </p>
            <p>
              <strong>Manufacturer:</strong> {shoes.manufacturer}
            </p>
            <p>
              <strong>Type:</strong> {shoes.categoryName}
            </p>
            <p>
              <strong>Price (đ):</strong> {shoes.price}
            </p>
            <p>
              <strong>Production date:</strong> {formatDate(shoes.productionDate)}
            </p>
            <p>
              <strong>Import Date:</strong> {formatDate(shoes.importDate)}
            </p>

            {/* Button */}
            <div className="mt-4">
              <Button
                variant="outline-primary"
                onClick={() => navigate(-1)}
              >
                Quay Lại
              </Button>
            </div>
          </Col>
        </Row>
      </div>
    </Container>
  );
}

export default ShoesDetail;