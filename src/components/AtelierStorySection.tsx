export function AtelierStorySection() {
  const pillars = [
    {
      index: '01.',
      title: 'ลูกไม้เนื้อนุ่มไม่ระคายผิว',
      description:
        'คัดเลือกลูกไม้ชองติยี่ ลูกไม้ฉลุคอตตอน และงานถักโครเชต์เส้นใยธรรมชาติที่ผ่านการซักฟอกให้นุ่มเป็นพิเศษ สวมใส่ได้ทั้งวันโดยไม่บาดผิว',
    },
    {
      index: '02.',
      title: 'ซับในผ้าซาตินและมัสลินเต็มตัว',
      description:
        'ทุกชุดจาก PALMMY ตัดเย็บซับในประกบอย่างประณีตเพื่อความเรียบร้อย มั่นใจ ไม่บางโปร่งจนเกินไป และช่วยทิ้งตัวสวยเป็นธรรมชาติ',
    },
    {
      index: '03.',
      title: 'แพตเทิร์นรับกับสรีระสาวเอเชีย',
      description:
        'ปรับแต่งช่วงไหล่ อก และเอวอย่างพิถีพิถัน พร้อมช่วงแขนพองและชายระบายที่ช่วยให้รูปร่างดูละมุนอ่อนหวานในทุกมุมมอง',
    },
  ];

  return (
    <section
      id="craftsmanship"
      className="border-t border-[#E8DFDB] bg-[#F6F1EE]/65 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial intro & customer proof */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium text-[#984554]">
                ความใส่ใจจากห้องตัดเย็บ PALMMY
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-[#261E1D] text-balance sm:text-4xl">
                ความหวานละมุนที่สัมผัสได้ในทุกฝีเข็ม
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#6E5F5C]">
                เราเชื่อว่าเสื้อผ้าแนวหวานประดับลูกไม้ควรสวมใส่ได้อย่างสบายใจในชีวิตจริง
                จึงให้ความสำคัญตั้งแต่การคัดเลือกลายลูกไม้จนถึงการเก็บตะเข็บด้านในให้เรียบเนียนที่สุด
              </p>
            </div>

            {/* Attributable testimonial adjacent to craftsmanship claim */}
            <blockquote className="mt-8 rounded-xl border border-[#E8DFDB] bg-white p-6">
              <p className="text-sm leading-relaxed text-[#261E1D]">
                “เดิมกังวลว่าเดรสลูกไม้จะคันและใส่แล้วพองเกินไป แต่พอได้ลองรุ่น Chantilly
                ของร้าน PALMMY ผ้าซับในนุ่มมาก ทรงเข้ารูปพอดีเอว ใส่ไปงานแต่งเพื่อนมีแต่คนทักว่าชุดหวานและดูแพงมากค่ะ”
              </p>
              <footer className="mt-4 text-xs text-[#6E5F5C]">
                คุณพิมลวรรณ จันทร์เพ็ญ <span aria-hidden="true">·</span> ลูกค้าประจำจากกรุงเทพมหานคร
              </footer>
            </blockquote>
          </div>

          {/* Right 3 editorial pillars */}
          <div className="divide-y divide-[#E8DFDB] rounded-xl border border-[#E8DFDB] bg-white lg:col-span-7">
            {pillars.map((pillar) => (
              <div key={pillar.index} className="p-6 sm:p-7">
                <h3 className="text-base font-semibold text-[#261E1D]">
                  <span className="mr-2 font-display text-lg text-[#984554] tabular-nums">
                    {pillar.index}
                  </span>
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6E5F5C]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
