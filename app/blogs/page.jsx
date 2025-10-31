// components
import BlogsComponent from "../components/BlogsComponent"

function page() {
  return (
    <div className="my-4">
      <h1 className="font-bold text-4xl mt-4 ml-4">Blogs Page</h1>
      <div className="flex flex-col gap-y-7 justify-center items-center">
        <BlogsComponent heading={"UI Interactions of the week"} date={"3/12/2021"} name={"Fusion App"} description={"Fusion App is an AI-powered web application that allows users to generate high-quality images from text prompts using advanced machine learning models. The platform provides a clean, intuitive interface where users can customize styles, moods, and image dimensions, making creativity accessible to everyone. Built with Next.js, it demonstrates expertise in frontend development, API integration, and modern UI design."} />
        <BlogsComponent heading={"UI Interactions of the week"} date={"14/2/2022"} name={"Ecommerce Store"} description={"A fully functional e-commerce web application featuring product listings, shopping cart, checkout, and user authentication. Built with Next.js and integrated with a secure payment gateway, it delivers a smooth and responsive shopping experience with modern UI and optimized performance."} />
        <BlogsComponent heading={"UI Interactions of the week"} date={"22/6/2022"} name={"CFA"} description={"A corporate website designed for CFA, a leading construction company in Saudi Arabia. The platform highlights the company’s services, completed projects, and client trust through a clean, professional layout. Built with Next.js, it focuses on responsive design, smooth navigation, and a strong brand presentation."} />
      </div>
    </div>
  )
}

export default page
