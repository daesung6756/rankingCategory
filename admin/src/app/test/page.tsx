export default function TestPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 flex items-center justify-center p-8">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Tailwind Test</h1>
        <p className="text-gray-600 mb-6">
          이 페이지가 제대로 보인다면 Tailwind CSS가 정상 작동하는 것입니다.
        </p>
        <div className="grid grid-cols-3 gap-4">
          <div className="h-20 bg-red-500 rounded-lg"></div>
          <div className="h-20 bg-blue-500 rounded-lg"></div>
          <div className="h-20 bg-green-500 rounded-lg"></div>
        </div>
        <button className="mt-6 w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3 px-6 rounded-lg hover:shadow-lg transition-all">
          버튼 테스트
        </button>
      </div>
    </div>
  )
}
