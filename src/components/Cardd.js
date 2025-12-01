import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function Cardd({el}) {
  return (
    <div style={{ display:'flex',justifyContent:'center' }}>
        <Card style={{ width: '35rem', height:'35rem' }}>
      <Card.Img variant="top" src={el.img} />
      <Card.Body>
        <Card.Title>{el.profession}</Card.Title>
        <Card.Text>
          {el.name}<br/>
          {el.age}
        </Card.Text>
        <Button href='./CV-leila-masterr-FINALT(1)[1].pdf' target='_blank'>Go somewhere</Button>
      </Card.Body>
    </Card>
    </div>
  )
}

export default Cardd
