const About = () => {
  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">关于</h1>
        <p className="text-sm text-ink-mute">简单介绍一下自己</p>
      </header>
      <section className="rounded-card border border-line bg-card p-8 shadow-soft">
        <p className="max-w-2xl text-sm leading-relaxed text-ink-soft">
          Hi，我是鱼腥草，一名前端开发者。这里记录我的学习与项目。
        </p>
      </section>
    </div>
  );
};

export default About;
