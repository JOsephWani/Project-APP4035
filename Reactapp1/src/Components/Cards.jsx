import './Cards.css'
import{ useState } from 'react'
export default function Cards({image, title, description}){
    const[ showDetails, setShowDetails] = useState(false)
    return(

        <div className="card">
            <img
               src={image}
               alt={title}
               classname="cardImage"
        />
        <div className="cardContent">
            <h1>{title}</h1>
            <p>{description}</p>

            {showDetails && <p>Description</p>}

            <button onClick={ () =>{ setShowDetails(!showDetails) } }>
                {showDetails ? "Show Less" : "Show More"}
            </button>
        </div>
    </div>
    )

}
