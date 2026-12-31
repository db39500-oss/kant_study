import Image from "next/image";

export default function AboutPage() {
  return (
    <>
      <p>블로그 소개</p>
      {/* public/images/ ... .jpg => /images/...jpg
       <img src="" /> */}
      <Image
        src="/images/cream.png"
        alt="크림이"
        width={200}
        height={160}
        loading="eager"
      />
    </>
  );
}
