import Image from "next/image";
import Link from "next/link";

const Brand = () => {
  return (
    <Link href="/">
      <Image
        src="/images/zm-logo.png"
        width={60}
        height={60}
        alt="logo"
        priority
      />
    </Link>
  );
};

export default Brand;
