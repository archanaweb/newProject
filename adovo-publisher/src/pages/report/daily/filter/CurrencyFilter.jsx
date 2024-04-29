import React from 'react'

const CurrencyFilter = () => {
    return (
        <div className="SelectFilter d-inline">                   
                  
            <div className="form-check form-check-inline">
                <label className="form-check-label fancy" htmlFor="currency_all">
                    <input className="form-check-input" type="checkbox" id="currency_all" name="currency[]" hidden /><span>All</span>
                </label>
            </div>

            <div className="form-check form-check-inline">
                <label className="form-check-label fancy" htmlFor="currency_usd">
                    <input className="form-check-input" type="checkbox" id="currency_usd" name="currency[]" value="2" hidden /><span>$ USD</span>
                </label>
            </div>

            <div className="form-check form-check-inline">
                <label className="form-check-label fancy" htmlFor="currency_euro">
                    <input className="form-check-input" type="checkbox" id="currency_euro" name="currency[]" value="3" hidden /><span>€ EURO</span>                      
                </label>
            </div>

            <div className="form-check form-check-inline">
                <label className="form-check-label fancy" htmlFor="currency_gbp">
                    <input className="form-check-input" type="checkbox" id="currency_gbp" name="currency[]" value="4" hidden /><span>£ GBP</span>
                </label>
            </div>

            <div className="form-check form-check-inline">
                <label className="form-check-label fancy" htmlFor="currency_aud">
                    <input className="form-check-input" type="checkbox" id="currency_aud" name="currency[]" value="5" hidden /><span>$ AUD</span>
                </label>
            </div>

            <div className="form-check form-check-inline">
                <label className="form-check-label fancy" htmlFor="currency_inr">
                    <input className="form-check-input" type="checkbox" id="currency_inr" name="currency[]" value="6" hidden /><span>₹ INR</span>
                </label>
            </div>          

        </div> 
    )
}

export default CurrencyFilter
