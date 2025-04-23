import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function Home() {
  return (
    <>
      <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                  Hierarchical Design Token Dictionary
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  Manage design tokens across multiple applications with inheritance, contextual theming, and API
                  access.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Link href="/dictionaries/create">
                  <Button size="lg">Create Dictionary</Button>
                </Link>
                <Link href="/api-docs">
                  <Button size="lg" variant="outline">
                    API Documentation
                  </Button>
                </Link>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="relative h-[350px] w-full overflow-hidden rounded-xl border bg-background p-4 shadow-xl">
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <div className="h-4 w-32 rounded bg-muted"></div>
                    <div className="h-6 w-48 rounded bg-muted"></div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2 rounded-lg border p-4">
                      <div className="h-24 rounded-md bg-primary"></div>
                      <div className="h-4 w-full rounded bg-muted"></div>
                      <div className="h-3 w-3/4 rounded bg-muted"></div>
                    </div>
                    <div className="space-y-2 rounded-lg border p-4">
                      <div className="h-24 rounded-md bg-secondary"></div>
                      <div className="h-4 w-full rounded bg-muted"></div>
                      <div className="h-3 w-3/4 rounded bg-muted"></div>
                    </div>
                    <div className="space-y-2 rounded-lg border p-4">
                      <div className="h-24 rounded-md bg-accent"></div>
                      <div className="h-4 w-full rounded bg-muted"></div>
                      <div className="h-3 w-3/4 rounded bg-muted"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Key Features</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Everything you need to manage design tokens across your organization
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-12 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle>Hierarchical Structure</CardTitle>
                <CardDescription>Create parent-child relationships between design systems</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Define a global parent dictionary with core brand styles, then create sub-dictionaries that inherit
                  and override specific tokens.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Contextual Theming</CardTitle>
                <CardDescription>Define token values based on context</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Set different values for tokens based on theme, form factor, density, or direction to create
                  responsive and adaptive designs.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>API Access</CardTitle>
                <CardDescription>Programmatically access your design tokens</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Use our RESTful API to fetch tokens for any dictionary, including inherited tokens and contextual
                  values.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Token Referencing</CardTitle>
                <CardDescription>Define tokens based on other tokens</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Create relationships between tokens by referencing other tokens, making it easy to maintain
                  consistency.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Visual Presentation</CardTitle>
                <CardDescription>See your tokens in action</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Preview how your tokens will appear in different contexts with our visual presentation layer.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>v0 Integration</CardTitle>
                <CardDescription>Seamless integration with v0</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Link your v0 projects to specific design dictionaries to automatically use your tokens when generating
                  UI components.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  )
}
