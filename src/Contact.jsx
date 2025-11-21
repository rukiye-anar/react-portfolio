import { useForm } from 'react-hook-form';
import { useState } from 'react';
function Contact(){
  const [submitMsg, setSubmitMsg] = useState("")
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } =useForm();
  const onSubmit = (data) => {
    console.log(data);
    setSubmitMsg("Mesajınız Başarıyla Gönderildi.");
    reset();
  };
    return(
      <div className="contact-page-container">
      <div className="contact-content">
        <h1>İletişime Geçin</h1>
        <p>
          Benimle bir proje hakkında konuşmak, soru sormak veya sadece 
          merhaba demek için aşağıdaki formu kullanabilirsiniz.
        </p>
        <form className="contact-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            {submitMsg && <p className='success'>{submitMsg}</p>}
            <label htmlFor="name">İsim</label>
            <input 
              type="text" 
              id="name" 
              name="name"
              {...register("name",{
                required : true
              })}
            />
             {errors.name && errors.name.type === "required" && (<p>İsminizi yazınız</p>)}
          </div>

          <div className="form-group">
            <label htmlFor="email">E-posta</label>
            <input 
              type="email" 
              id="email" 
              name="email"
              {...register("email",{
                required:true,
                pattern:/^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/
              }
              )}
            />
            {errors.email && errors.email.type === "required" && (<p>Email geçersiz</p>)}
          </div>

          <div className="form-group">
            <label htmlFor="message">Mesajınız</label>
            <textarea 
              id="message" 
              name="message" 
              rows="6"
              {...register("message",{
                required:true,
                maxLength: 200
              })}
             
            ></textarea>
             {errors.message && errors.message.type === "required" && (<p>Mesajınızı yazınız</p>)}
          </div>

          <button type="submit" className="submit-btn">
            Gönder
          </button>

        </form>
      </div>
    </div>
    )
}
export default Contact;