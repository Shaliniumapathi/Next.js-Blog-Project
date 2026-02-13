export default function Contact(){
    return(
        <section className="bg-gray-100 py-12">
  <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
    
    <h2 className="text-3xl font-bold text-center mb-6">Contact Us</h2>

    <form className="space-y-5">
      <div>
        <label className="block mb-1 font-semibold">Full Name</label>
        <input 
          type="text" 
          placeholder="Enter your name"
          className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

    
      <div>
        <label className="block mb-1 font-semibold">Email Address</label>
        <input 
          type="email" 
          placeholder="Enter your email"
          className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block mb-1 font-semibold">Phone Number</label>
        <input 
          type="tel" 
          placeholder="Enter your phone number"
          className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

    
      <div>
        <label className="block mb-1 font-semibold">Message</label>
        <textarea 
          rows="4"
          placeholder="Write your message..."
          className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        ></textarea>
      </div>

   
      <button 
        type="submit"
        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
      >
        Send Message
      </button>

    </form>
  </div>
</section>

    )
}