import './Spacle.css'
import img11 from '../../assets/11.svg'
import img12 from '../../assets/12.svg'

function Spacle() {
    return(
        <div className='spac_title'>
            <div className='spac_texts'>
                <h3 className='spac_h3'>Special Dishes</h3>
                <h1 className='spac_h1'>Standout Dishes <br /> From Our Menu</h1>
            </div>

            <div className='icon'>
                <img className='spac_img1' src={img11} alt="" />
                <img className='spac_img2' src={img12} alt="" />
            </div>
        </div>
    )
}


export default Spacle