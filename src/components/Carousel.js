import React from 'react'

export default function Carousel() {
  return (
    <div><div id="carouselExampleControls" className="carousel slide" data-bs-ride="carousel" style={{ objectFit: "contain !important" }}>
      <div className="carousel-inner" id='carousel'>
        <div className="carousel-caption d-none d-md-block" style={{ zIndex: "10" }}>
          <form className="d-flex">
            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
            <button className="btn btn-outline-success text-white bg-success" type="submit">Search</button>
          </form>
        </div>
        <div className="carousel-item active">
          <img src="https://www.foodandwine.com/thmb/0SHv4wzGz7OBOcYtVbRWQeuR2CQ=/750x0/filters:no_upscale():max_bytes(150000):strip_icc():format(webp)/MSG-Smash-Burger-FT-RECIPE0124-d9682401f3554ef683e24311abdf342b.jpg" className="d-block w-100" style={{ filter: "brightness(30%)" }} alt="" />
        </div> <div className="carousel-item">
          <img src="https://vegplatter.in/files/public/images/partner/catalog/272/Mix.-Veg.-Pizza.jpg" className="d-block w-100" style={{ filter: "brightness(30%)" }} alt="https://source.unsplash.com/random/300x300/?" />
        </div>
        <div className="carousel-item">
          <img src="https://vegplatter.in/files/public/images/partner/catalog/272/Mix.-Veg.-Pizza.jpg" className="d-block w-100" style={{ filter: "brightness(30%)" }} alt="https://source.unsplash.com/random/300x300/?" />
        </div>
      </div>
      <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div></div>
  )
}
