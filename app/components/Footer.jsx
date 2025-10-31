import { Facebook, Twitter, Linkedin } from "lucide-react";

function Footer() {
  return (
    <div className="bg-[#edf7fa] pt-16 py-16 ">
      <div className="flex items-center justify-center gap-16 ">
        <a href={"https://www.facebook.com/profile.php?id=100009605711709"}>
          <Facebook className="text-gray-700 hover:text-black cursor-pointer" />
        </a>
        <Twitter className="text-gray-700 hover:text-black cursor-pointer" />
        <Linkedin className="text-gray-700 hover:text-black cursor-pointer" />
      </div>
      <p className="text-center mt-3 text-sm">© 2023 All Rights Reserve <span className="font-bold">Pir Muhammad Adnan Khan </span></p>
    </div>
  );
}

export default Footer;
