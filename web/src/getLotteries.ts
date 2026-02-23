export default async function getLotteries() {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/lotteries`);
    const data = await response.json();
    return data;
}