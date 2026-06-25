

function Contact() {
  return (
    <div>
    <section className="contact">
      <div className="contact-container">
        <span className="section-title">Get in Touch</span>

        <h1>
          For project inquiries, please use the contact form below.
        </h1>

        <form action="https://api.web3forms.com/submit" method="POST">

          <input type="hidden" name="access_key" value="5363077e-c065-4639-9397-2b30b3b8b738"/>


          <label>Name</label>

          <div className="name-row">
            <input type="text" placeholder="First Name" name="firstname" required/>
            <input type="text" placeholder="Last Name" name="lastname" required/>
          </div>

          <label>Email</label>
          <input type="email" placeholder="Enter your email" name="email" required/>

          <label>Subject</label>
          <input type="text" placeholder="Subject" required name="subject"/>

          <label>Message</label>
          <textarea
            rows="8"
            placeholder="Write your message..."  required name="message"
          ></textarea>

          <button type="submit">
            Submit
          </button>

        </form>

      </div>
    </section>
    </div>
  );
}

export default Contact;