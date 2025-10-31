import Slider from 'react-slick'

import './index.css'

const PlanetItem = props => {
  const {planetsList} = props

  const settings = {
    slidesToShow: 1,
    dots: true,
    slidesToScroll: 1,
  }

  return (
    <div className="planets-container">
      <h1 className="heading">PLANETS</h1>
      <Slider {...settings}>
        {planetsList.map(planet => {
          const {id, name, imageUrl, description} = planet
          return (
            <div key={id} className="planet-slide">
              <img
                src={imageUrl}
                alt={`planet ${name}`}
                className="planet-image"
              />
              <h2 className="planet-name">{name}</h2>
              <p className="planet-description">{description}</p>
            </div>
          )
        })}
      </Slider>
    </div>
  )
}
export default PlanetItem
