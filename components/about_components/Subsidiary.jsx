import { assets } from "@assets/assets";
import Image from "next/image";
const Subsidiary = () => {
  return (
    <section className="flex flex-col gap-5 items-center">
      <h2 className="small-section-title text-primary">Our Subsidiaries</h2>
      <div className="flex flex-wrap items-center justify-center gap-10">
        <Image
          className="h-[40px] w-auto min-w-max"
          src={assets.cardinal_energies_logo}
          alt="Cardinal Energies"
        />
        <Image
          className="h-[40px] w-auto min-w-max"
          src={assets.ctcl_uk_logo}
          alt="Cardinal Torch Company Limited UK"
        />
      </div>
    </section>
  );
};

export default Subsidiary;
