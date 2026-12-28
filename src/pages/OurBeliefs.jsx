import bg from "../../assets/nature-2.jpg";

const beliefs = [
  {
    title: "The Bible",
    paragraphs: [
      `We believe all scripture is given by inspiration of God (2 Timothy 3:16) and that God has promised to preserve His words for all of eternity (Psalm 12:6-7). We believe that the Bible we hold in our hands is the product of God’s promise of preservation, that every word of it is pure (Proverbs 30:5), and that within its pages we have the certainty of the words of truth (Proverbs 22:20-21).`,
      `We hold to the King James Version of the Bible as the inerrant standard for the English-speaking world. It is our desire when ministering in other languages to use a Bible directly translated from the KJV or one that is translated from the same line of Hebrew and Greek texts.`,
    ],
  },
  {
    title: "The Trinity",
    paragraphs: [
      `We believe in one God, the Creator of all things Who has eternally existed as three Persons: The Father, the Word, and the Holy Ghost (1 John 5:7). We reject any form of Modalism and heresy that denies the deity of the Lord Jesus Christ.`,
    ],
  },
  {
    title: "Salvation",
    paragraphs: [
      `We believe that salvation is a free gift found only in the grace provided to us through the Lord Jesus Christ. There is no amount of good works or deeds that anyone can perform to earn their way to heaven or merit any forgiveness from God (Ephesians 2:8-9; Titus 3:5). We believe that someone is saved from their sins when they place their faith in Christ by believing the Gospel: “that Christ died for our sins according to the scriptures; And that he was buried, and that he rose again the third day according to the scriptures” (1 Corinthians 15:1-4; Ephesians 1:13).`,
      `We believe that all those who have received the gift of salvation are kept eternally secure by God Himself, and have no ability to forfeit that salvation under any circumstances (John 3:16; 10:27-30; Jude 1:1; Ephesians 4:30; Romans 8:29-39; etc.).`,
    ],
  },
  {
    title: "The Church",
    paragraphs: [
      `We believe that the Church, the Body of Christ (Colossians 1:24), is made up of every true born-again Christian on earth and in heaven (Ephesians 3:15). We believe that the Church is a distinct entity separate from the Nation of Israel (1 Corinthians 10:32). We believe that at the moment someone is saved they are spiritually baptized into the Body of Christ (1 Corinthians 12:13) and, spiritually, are no longer a Jew nor a Gentile (Galatians 3:28). We believe that after the Rapture, there will again be a distinction between Jew and Gentile believers who are saved from that point on (Revelation 7:1-17). We believe that the Lord Jesus Christ is the Head of the Church (Colossians 1:18), and that no institution on earth can usurp that authority.`,
      `We believe that, along with this spiritual reality, God has also instructed believers to physically assemble in what we normally call local churches. We believe that it is in these local churches that believers gather under the authority of the word of God (1 Timothy 3:16-17) by the leadership of a pastor or pastors (1 Peter 5:1-4). We believe that there are only two offices that may be held in the local church: pastors (also called bishops and elders) and deacons (Philippians 1:1). We believe that there are two specific ordinances given to be carried out by local churches: Baptism (Matthew 28:19) and the Lord’s Supper (1 Corinthians 11:20-34). We believe that each local church ought to be autonomous and submit only to the Lord Jesus Christ Himself and His word (Acts 14:23; 20:32).`,
    ],
  },
  {
    title: "The Great Commission",
    paragraphs: [
      `We believe that the Great Commission consists not only of evangelism, but also of discipleship (Matthew 28:19-20). We believe, therefore, that every local church exists to glorify God by evangelizing the lost (2 Corinthians 5:17-21), by discipling the saved (2 Timothy 2:2), and by ordaining pastors (Titus 1:5) to plant more local churches around the world that will do the same (Acts 14:23). We believe that every Christian has a responsibility to take part in the Great Commission through being submitted to their local church.`,
    ],
  },
  {
    title: "Future Events",
    paragraphs: [
      `We believe that the next event on God’s prophetic calendar is the Rapture of the Church (1 Thessalonians 4:13-18). We believe that the Rapture will be followed by the remainder of Daniel’s 70 Weeks of Prophecy commonly referred to as the Tribulation (Matthew 24:21). We believe that at the end of this time of Tribulation the Lord Jesus Christ will return with His Church to establish His physical kingdom on the earth where He will reign as the King of the Jews from David’s Throne in Jerusalem for 1,000 years (Revelation 19:11-20:11).`,
    ],
  },
];

export const OurBeliefs = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Photo with title */}
      <div className="relative h-[50vh] lg:h-[60vh] flex items-center justify-center">
        <img
          src={bg}
          alt="Montenegro nature"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <h1 className="relative text-2xl font-bold tracking-tight text-white drop-shadow-lg">
          Our Beliefs
        </h1>
      </div>

      <section className="container max-w-4xl mx-auto px-6 py-16 md:py-20">
        {/* Belief sections */}
        <div className="space-y-12 md:space-y-16">
          {beliefs.map((belief, index) => (
            <article key={belief.title}>
              <div className="flex items-center gap-4 mb-5">
                <span className="text-sm text-foreground tracking-widest">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h2 className="text-base font-semibold text-foreground">
                  {belief.title}
                </h2>
              </div>

              <div className="space-y-5 pl-0 md:pl-10">
                {belief.paragraphs.map((paragraph, paragraphIndex) => (
                  <p
                    key={paragraphIndex}
                    className="text-sm leading-8 text-foreground"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {index !== beliefs.length - 1 && (
                <div className="border-b border-border mt-12 md:mt-16" />
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
