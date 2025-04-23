import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CopyIcon } from "lucide-react"

export default function ApiDocsPage() {
  return (
    <div className="container py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">API Documentation</h1>
        <p className="text-muted-foreground mt-1">Learn how to access design tokens programmatically</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[250px_1fr]">
        <div className="hidden lg:block">
          <div className="sticky top-20 space-y-4">
            <div>
              <h3 className="font-medium mb-2">Getting Started</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#authentication" className="text-muted-foreground hover:text-foreground">
                    Authentication
                  </a>
                </li>
                <li>
                  <a href="#rate-limits" className="text-muted-foreground hover:text-foreground">
                    Rate Limits
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-2">Endpoints</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#get-all-tokens" className="text-muted-foreground hover:text-foreground">
                    Get All Tokens
                  </a>
                </li>
                <li>
                  <a href="#get-token" className="text-muted-foreground hover:text-foreground">
                    Get Specific Token
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="space-y-10">
          <section id="authentication">
            <h2 className="text-2xl font-bold mb-4">Authentication</h2>
            <p className="mb-4">
              All API requests require authentication using an API key. You can generate an API key in your account
              settings.
            </p>
            <p className="mb-4">Include your API key in the request headers:</p>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <code className="bg-muted p-2 rounded text-sm font-mono">
                    Authorization: Bearer your_api_key_here
                  </code>
                  <Button variant="ghost" size="icon">
                    <CopyIcon className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </section>

          <section id="rate-limits">
            <h2 className="text-2xl font-bold mb-4">Rate Limits</h2>
            <p className="mb-4">
              The API is rate limited to 100 requests per minute per API key. If you exceed this limit, you will receive
              a 429 Too Many Requests response.
            </p>
          </section>

          <section id="get-all-tokens">
            <h2 className="text-2xl font-bold mb-4">Get All Tokens</h2>
            <p className="mb-4">Retrieve all tokens for a specific dictionary, including inherited tokens.</p>

            <Card className="mb-6">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Endpoint</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <code className="bg-muted p-2 rounded text-sm font-mono">
                    GET /api/design-tokens/{"{dictionaryId}"}
                  </code>
                  <Button variant="ghost" size="icon">
                    <CopyIcon className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            <h3 className="font-semibold mb-2">Request Parameters</h3>
            <Card className="mb-6">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Example Request</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <code className="bg-muted p-2 rounded text-sm font-mono">
                    GET /api/design-tokens/product-a?context=theme:dark&formFactor:mobile&category=colors
                  </code>
                  <Button variant="ghost" size="icon">
                    <CopyIcon className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            <h3 className="font-semibold mb-2">Query Parameters</h3>
            <div className="overflow-x-auto mb-6">
              <table className="min-w-full border-collapse">
                <thead>
                  <tr className="border-b">
                    <th className="py-2 px-4 text-left font-medium">Parameter</th>
                    <th className="py-2 px-4 text-left font-medium">Type</th>
                    <th className="py-2 px-4 text-left font-medium">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="py-2 px-4 font-mono text-sm">context</td>
                    <td className="py-2 px-4">string</td>
                    <td className="py-2 px-4">
                      Optional. Specify the context to retrieve contextual values (e.g.,{" "}
                      <code>theme:dark&formFactor:mobile</code>)
                    </td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 px-4 font-mono text-sm">category</td>
                    <td className="py-2 px-4">string</td>
                    <td className="py-2 px-4">
                      Optional. Filter tokens by category (e.g., <code>colors</code>, <code>typography</code>)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="font-semibold mb-2">Response</h3>
            <Tabs defaultValue="success">
              <TabsList>
                <TabsTrigger value="success">Success (200 OK)</TabsTrigger>
                <TabsTrigger value="error">Error (401 Unauthorized)</TabsTrigger>
              </TabsList>
              <TabsContent value="success">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <code className="text-sm font-mono">application/json</code>
                      <Button variant="ghost" size="icon">
                        <CopyIcon className="h-4 w-4" />
                      </Button>
                    </div>
                    <pre className="bg-muted p-4 rounded text-sm font-mono overflow-x-auto">
                      {`{
  "dictionary": {
    "id": "product-a",
    "name": "Product A",
    "type": "sub",
    "parentId": "global-brand"
  },
  "tokens": [
    {
      "name": "color.primary",
      "category": "color",
      "type": "color",
      "value": "#0070f3",
      "description": "Primary brand color",
      "source": "product-a",
      "isOverridden": true,
      "contextualValues": {
        "theme:dark": "#3291ff"
      }
    },
    {
      "name": "color.secondary",
      "category": "color",
      "type": "color",
      "value": "#7928ca",
      "description": "Secondary brand color",
      "source": "global-brand",
      "isOverridden": false,
      "contextualValues": {
        "theme:dark": "#9e55d9"
      }
    }
  ]
}`}
                    </pre>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="error">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <code className="text-sm font-mono">application/json</code>
                      <Button variant="ghost" size="icon">
                        <CopyIcon className="h-4 w-4" />
                      </Button>
                    </div>
                    <pre className="bg-muted p-4 rounded text-sm font-mono overflow-x-auto">
                      {`{
  "error": "Unauthorized",
  "message": "Invalid or missing API key"
}`}
                    </pre>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </section>

          <section id="get-token">
            <h2 className="text-2xl font-bold mb-4">Get Specific Token</h2>
            <p className="mb-4">Retrieve a specific token by name from a dictionary.</p>

            <Card className="mb-6">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Endpoint</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <code className="bg-muted p-2 rounded text-sm font-mono">
                    GET /api/design-tokens/{"{dictionaryId}"}/{"{tokenName}"}
                  </code>
                  <Button variant="ghost" size="icon">
                    <CopyIcon className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            <h3 className="font-semibold mb-2">Query Parameters</h3>
            <div className="overflow-x-auto mb-6">
              <table className="min-w-full border-collapse">
                <thead>
                  <tr className="border-b">
                    <th className="py-2 px-4 text-left font-medium">Parameter</th>
                    <th className="py-2 px-4 text-left font-medium">Type</th>
                    <th className="py-2 px-4 text-left font-medium">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="py-2 px-4 font-mono text-sm">context</td>
                    <td className="py-2 px-4">string</td>
                    <td className="py-2 px-4">
                      Optional. Specify the context to retrieve contextual values (e.g.,{" "}
                      <code>theme:dark&formFactor:mobile</code>)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h3 className="font-semibold mb-2">Response</h3>
            <Tabs defaultValue="success">
              <TabsList>
                <TabsTrigger value="success">Success (200 OK)</TabsTrigger>
                <TabsTrigger value="error">Error (404 Not Found)</TabsTrigger>
              </TabsList>
              <TabsContent value="success">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <code className="text-sm font-mono">application/json</code>
                      <Button variant="ghost" size="icon">
                        <CopyIcon className="h-4 w-4" />
                      </Button>
                    </div>
                    <pre className="bg-muted p-4 rounded text-sm font-mono overflow-x-auto">
                      {`{
  "name": "color.primary",
  "category": "color",
  "type": "color",
  "value": "#0070f3",
  "description": "Primary brand color",
  "source": "product-a",
  "isOverridden": true,
  "contextualValues": {
    "theme:dark": "#3291ff"
  }
}`}
                    </pre>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="error">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <code className="text-sm font-mono">application/json</code>
                      <Button variant="ghost" size="icon">
                        <CopyIcon className="h-4 w-4" />
                      </Button>
                    </div>
                    <pre className="bg-muted p-4 rounded text-sm font-mono overflow-x-auto">
                      {`{
  "error": "Not Found",
  "message": "Token 'color.invalid' not found in dictionary 'product-a' or its parent dictionaries"
}`}
                    </pre>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </section>
        </div>
      </div>
    </div>
  )
}
