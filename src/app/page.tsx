import TextInputBox from '@/components/TextInputBox';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col items-center justify-center">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Text Submission App
            </h1>
            <p className="text-gray-600 text-lg">
              Submit and manage your text entries with ease
            </p>
          </div>

          {/* Card Container */}
          <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-2xl">
            <TextInputBox />
          </div>
        </div>
      </div>
    </main>
  );
}
