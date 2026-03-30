interface Prop {
    children: React.ReactNode
}

export default function AppLayout({ children }: Prop) {
    return (
        <>
            <div className="grid grid-cols-1 ">
                
                <div className="">{children}</div>
            </div>
        </>
    )
}