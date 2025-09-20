import './App.css'

function App() {
  

  return (
    <>
     <div>
  <video className="bg-video" playsInline="playsinline" autoPlay="autoplay" muted="muted" loop="loop"><source src="assets/mp4/bg.mp4" type="video/mp4" /></video>
  {/* Masthead*/}
  <div className="masthead">
    <div className="masthead-content text-white">
      <div className="container-fluid px-4 px-lg-0">
        <h1 className="fst-italic lh-1 mb-4">Web Sitemiz Yakında Açılıyor</h1>
        <p className="mb-5">Bu sitenin gelişimini tamamlamak için çok çalışıyoruz. Güncellemeleri almak ve yayına girdiğimizde bildirim almak için aşağıya kaydolun!!</p>
       
        <form id="contactForm" data-sb-form-api-token="API_TOKEN">
          {/* Email address input*/}
          <div className="row input-group-newsletter">
            <div className="col"><input className="form-control" id="email" type="email" placeholder="Email adresi giriniz..." aria-label="Email adresi giriniz..." data-sb-validations="required,email" /></div>
            <div className="col-auto">
              <button className="btn btn-primary disabled" id="submitButton" type="submit">Beni Bilgilendir!  </button> 
              {/* This button is disabled on page load, so the user must fill out the email field before it becomes enabled */}
           
              </div>
          </div>
          <div className="invalid-feedback mt-2" data-sb-feedback="email:required">Bir email adresi gereklidir.</div>
          <div className="invalid-feedback mt-2" data-sb-feedback="email:email">Email geçerli değil.</div>
          {/* Submit success message*/}
          {/**/}
          {/* This is what your users will see when the form*/}
          {/* has successfully submitted*/}
          <div className="d-none" id="submitSuccessMessage">
            <div className="text-center mb-3 mt-2">
              <div className="fw-bolder">Form submission successful!</div>
              To activate this form, sign up at
              <br />
              <a href="https://startbootstrap.com/solution/contact-forms">https://startbootstrap.com/solution/contact-forms</a>
            </div>
          </div>
          {/* Submit error message*/}
          {/**/}
          {/* This is what your users will see when there is*/}
          {/* an error submitting the form*/}
          <div className="d-none" id="submitErrorMessage"><div className="text-center text-danger mb-3 mt-2">Error sending message!</div></div>
        </form>
      </div>
    </div>
  </div>
  {/* Social Icons*/}
  {/* For more icon options, visit https://fontawesome.com/icons?d=gallery&p=2&s=brands*/}
  <div className="social-icons">
    <div className="d-flex flex-row flex-lg-column justify-content-center align-items-center h-100 mt-3 mt-lg-0">
      <a href="https://twitter.com/" target="_blank" className="btn btn-dark m-3"><i className="fab fa-twitter" /></a>
      <a href="https://facebook.com/" target="_blank" className="btn btn-dark m-3"><i className="fab fa-facebook-f" /></a>
      <a href="https://instagram.com/" target="_blank" className="btn btn-dark m-3"><i className="fab fa-instagram" /></a>
    </div>
  </div>
</div>

    </>
  )
}

export default App
