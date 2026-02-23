export async function addLottery({name, prize}: {name: string, prize: string}) {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/lotteries`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, prize, type: 'simple' }),
    });
    
    if (!response.ok) {
        throw new Error('Failed to add lottery');
    }

    const data = await response.json();

    return data;
}


export async function registerToLottery({
    name,
    lotteryId,
}: {
    name: string;
    lotteryId: string;
}) {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, lotteryId }),
    });
    
    if (!response.ok) {
        throw new Error('Failed to register to lottery');
    }

    const data = await response.json();

    return data;
}