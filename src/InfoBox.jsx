 import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import SunnySnowingIcon from '@mui/icons-material/SunnySnowing';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';




export default function InfoBox({info}) {
  const INIT_url = "https://plus.unsplash.com/premium_photo-1678066986924-120fdbdf3439?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8ZHVzdHklMjB3ZWF0aGVyfGVufDB8fDB8fHww";
   
  const HOT_url = "https://images.unsplash.com/photo-1549389055-008961ff0002?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c3VtbWVyJTIwc2Vhc29ufGVufDB8fDB8fHww";
  const COLD_url = "https://images.unsplash.com/photo-1640955157682-1dab55d7cac7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8d2ludGVyJTIwc2Vhc29ufGVufDB8fDB8fHww";
  const RAIN_url = "https://media.istockphoto.com/id/2168524140/photo/full-frame-shot-of-wet-car-window-during-rainy-season.webp?a=1&b=1&s=612x612&w=0&k=20&c=6n_mQIBXijqrVddB1-EZuk_jQIjAVaPE_DyWqP7hIFc=";


    return (

      <div className="InfoBox">
        <div className='card-container'> 
         <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={
          info.humidity > 80 
          ? RAIN_url : info.temp > 15 
          ? HOT_url : COLD_url 
        }
        title="green iguana"
      />
      <CardContent>

        <Typography gutterBottom variant="h5" component="div">
         <i> {info.city} </i>
         {
          info.humidity > 80 
          ? <ThunderstormIcon/> : info.temp > 15 
          ? <SunnySnowingIcon/> : <AcUnitIcon/> 
        }
        </Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"} >

          <p>Temperature = {info.temp}&deg;C</p> 
          <p>Humidity = {info.humidity}</p> 
          <p>Minimum Temperature = {info.tempMin}&deg;C</p>
          <p>Maximum Temperature = {info.tempMax}&deg;C</p>
           <p>The weather can be described as <b>{info.weather}</b> and feels like {info.feelsLike}&deg;C</p>

        </Typography>
      </CardContent>
     
    </Card>
    </div>
      </div>

    );
} 
