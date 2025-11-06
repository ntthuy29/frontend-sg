import {
    Card,
    CardContent,
    CardHeader,
    CardTitle
} from "@/components/ui/card";


export function Header() {
    return (
        <>

            <Card>
                <CardHeader>
                    <CardTitle>Header Title</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>This is the content of the header.</p>
                </CardContent>
            </Card>


        </>
    )
}

