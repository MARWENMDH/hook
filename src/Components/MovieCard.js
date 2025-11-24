import Rating from '@mui/material/Rating';
import { useState } from 'react';
import Card from 'react-bootstrap/Card';
const MovieCard = ({el,i}) => {
  const [showMore, setShowMore] = useState(false);
  return (
    <Card style={{ width: '18rem' }}>
      <Card.Img style={{width:"287px", height:"407px"}} variant="top" src={el.posterURL} />
      <Card.Body>
        <Card.Title>{el.title}</Card.Title>
        <Card.Text>
          {showMore ? el.description : `${el.description.substring(0, 250)}`}
          
          <button onClick={()=>setShowMore(!showMore)}>{showMore? "show less":"show more"}</button>
        </Card.Text>
         <Rating name="read-only" value={el.rating} readOnly />
        
      </Card.Body>
    </Card>
  );
};
export default MovieCard;
