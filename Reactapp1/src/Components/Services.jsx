import Card from './Cards'
import './Services.css'
import webimage from '../assets/webimage.jpg'
import datastructures from '../assets/Datastructures.jpg'
import programming from '../assets/programming.jpg'

export default function Services(){
    return(
        
        <section className="services">
        <h1>Our Services</h1>
    
        <div className="cardContainer">
        <Card image = {webimage}
        title = {"Web Development"} 
        description = {"We offer comprehensive Services"} />

        <Card image = {datastructures}
        title = {"Web Development"} 
        description = {"Learn more about our web development "} />

        <Card image = {programming}
        title = {"Web Development"} 
        description = {"Dive into programming"} />
        </div>
        </section>
    )

}