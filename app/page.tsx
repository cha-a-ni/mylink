import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6 py-12 font-sans text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <main className="flex w-full max-w-2xl flex-col items-center text-center">
        {/* Profile Header */}
        <section className="mb-12 flex flex-col items-center">
          <div className="mb-6 h-32 w-32 overflow-hidden rounded-full border-4 border-zinc-100 bg-zinc-200 shadow-sm dark:border-zinc-800 dark:bg-zinc-800">
            {/* Placeholder for Profile Image - can be replaced with actual image */}
            <div className="flex h-full w-full items-center justify-center text-4xl font-bold text-zinc-400">
              YS
            </div>
          </div>
          <h1 className="mb-2 text-4xl font-bold tracking-tight">윤창식</h1>
          <p className="text-xl font-medium text-zinc-600 dark:text-zinc-400">
            Frontend Engineer & AI Agent Pipeline Designer
          </p>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-zinc-500 dark:text-zinc-400">
            "자랑하고 싶은 개발자"를 모토로 하며, 효율적인 프론트엔드 아키텍처와 
            AI를 활용한 개발 워크플로우 자동화에 열정을 가지고 있습니다.
          </p>
        </section>

        {/* Tech Stack */}
        <section className="mb-12 w-full">
          <h2 className="mb-6 text-sm font-semibold uppercase tracking-widest text-zinc-400">
            Tech Stack
          </h2>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              "TypeScript", "Next.js", "React", "TailwindCSS", 
              "Turborepo", "FSD Architecture", "Claude Code", "MCP"
            ].map((tech) => (
              <span 
                key={tech}
                className="rounded-full bg-zinc-100 px-4 py-1.5 text-sm font-medium text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Experience Summary */}
        <section className="mb-12 w-full">
          <h2 className="mb-6 text-sm font-semibold uppercase tracking-widest text-zinc-400">
            Experience
          </h2>
          <div className="space-y-6 text-left">
            <div>
              <h3 className="text-lg font-bold">오즈코딩스쿨</h3>
              <p className="text-sm text-zinc-500">프론트엔드 주강사 & AI 특강 | 2025.12 - 현재</p>
            </div>
            <div>
              <h3 className="text-lg font-bold">팀스파르타</h3>
              <p className="text-sm text-zinc-500">내배캠 리액트 트랙 튜터 | 2023.12 - 2025.05</p>
            </div>
            <div>
              <h3 className="text-lg font-bold">KC-MIC</h3>
              <p className="text-sm text-zinc-500">프론트엔드 엔지니어 (AI 연구 조직) | 2022.03 - 2023.09</p>
            </div>
          </div>
        </section>

        {/* Links */}
        <section className="flex flex-wrap justify-center gap-4">
          <a
            href="https://caesiumy.dev"
            target="_blank"
            className="flex items-center gap-2 rounded-lg bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Blog
          </a>
          <a
            href="https://github.com/caesiumy"
            target="_blank"
            className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition-all hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-900"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/chang-sik-yoon"
            target="_blank"
            className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-6 py-3 text-sm font-semibold text-zinc-900 transition-all hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:hover:bg-zinc-900"
          >
            LinkedIn
          </a>
        </section>

        <footer className="mt-20 text-sm text-zinc-400">
          © {new Date().getFullYear()} Yoon Chang-sik. Built with Next.js.
        </footer>
      </main>
    </div>
  );
}
