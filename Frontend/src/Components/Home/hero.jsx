import Image from "next/image";
import Link from "next/link"; // Add this import

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-black to-white- text-white">
      <div className="max-w-7xl mx-auto px-6 py-20 flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Text Content */}
        <div className="md:w-1/2">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
            Really Good Creative <br />
            and Technical Talent
          </h1>
          <p className="text-gray-200 text-lg mb-8">
            Finding a good employee and a professional is not always easy,
            but with this platform you will see that finding the right person
            can be easy and fast!
          </p>
          <Link href="/contactus">
            <button className="bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-md transition">
              Contact us
            </button>
          </Link>
        </div>

        {/* Illustration */}
        <div className="md:w-1/2 flex justify-center">
          <Image
            src="/cod.png" // Place your 3D illustration here in the public folder
            alt="Hero Illustration"
            width={1200}
            height={1300}
            className="w-full h-auto max-w-[600px] object-contain"
          />
        </div>
      </div>

      {/* Partner Logos */}
      <div className="bg-white py-6 px-4 rounded-t-3xl -mt-10 flex justify-center gap-10 flex-wrap">
        <Image src="/Goggle.png" alt="google" width={100} height={40} />
        <Image src="/nex.png" alt="nexcore" width={100} height={40} />
        <Image src="/Wip.PNG" alt="wipro" width={120} height={40} />
        <Image src="/b1.jpg" alt="Amazon" width={150} height={40} />
        <Image src="/tcs.jpg" alt="SpaceX" width={120} height={40} />
      </div>
    </section>
  );
}
