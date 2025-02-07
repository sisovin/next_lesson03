// Next.js supports the following HTTP methods: GET, POST, PUT, DELETE, PATCH, OPTIONS, HEAD

// 1. **GET**: Retrieves data or a resource from the server.
// 2. **POST**: Adds new data or a resource to the server.
// 3. **PUT**: Updates data or a resource on the server.
// 4. **DELETE**: Removes data or a resource from the server.
// 5. **PATCH**: Updates part of the data or a resource on the server.
// 6. **OPTIONS**: Retrieves the supported methods for a resource.
// 7. **HEAD**: Retrieves the headers for a resource.

// http://localhost:3000/api/users

export async function GET(request) {
  // Handle GET request for //app/api/users
  // Retrieve all users from the database or any data source
  const users = [
    { id: 1, name: "John Doe" },
    { id: 2, name: "Jane Doe" },
    { id: 3, name: "Alice" },
    { id: 4, name: "Bob" },
  ];

  // Send the users as a response using JSON.stringify
  return new Response(JSON.stringify(users), {
    headers: {
      "Content-Type": "application/json",
    },
  });
}

// http://localhost:3000/api/users?id=1

export async function HEAD(request) {
  // Check if there's an ID in the query parameters
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (id) {
    // Return single user if ID is provided
    const user = users.find((user) => user.id === Number(id));

    if (!user) {
      return new Response(JSON.stringify({ error: "User not found" }), {
        headers: { "Content-Type": "application/json" },
        status: 404,
      });
    }

    return new Response(JSON.stringify(user), {
      headers: { "Content-Type": "application/json" },
      status: 200,
    });
  }

  // Return all users if no ID is provided
  return new Response(JSON.stringify(users), {
    headers: { "Content-Type": "application/json" },
    status: 200,
  });
}

// http://
export async function POST(request) {
  try {
    const body = await request.json();

    // Process the request
    const newUser = {
      id: Date.now(),
      name: body.name,
    };

    return new Response(JSON.stringify(newUser), {
      headers: {
        "Content-Type": "application/json",
      },
      status: 201,
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Invalid request body" }), {
      headers: {
        "Content-Type": "application/json",
      },
      status: 400,
    });
  }
}


export async function PUT(request) {
  try {
    // Get the request body
    const body = await request.json();

    // Check if id and name are provided
    if (!body.id || !body.name) {
      return new Response(
        JSON.stringify({ error: "ID and name are required" }),
        {
          headers: { "Content-Type": "application/json" },
          status: 400,
        }
      );
    }

    // Simulate updating user in database
    const updatedUser = {
      id: Number(body.id),
      name: body.name,
    };

    return new Response(JSON.stringify(updatedUser), {
      headers: { "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Invalid request body" }), {
      headers: { "Content-Type": "application/json" },
      status: 400,
    });
  }
}

export async function DELETE(request) {
  try {
    // Get ID from the URL parameters
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return new Response(JSON.stringify({ error: "ID is required" }), {
        headers: { "Content-Type": "application/json" },
        status: 400,
      });
    }

    // Simulate deleting user from database
    const deletedUser = {
      id: Number(id),
      status: "deleted",
    };

    return new Response(JSON.stringify(deletedUser), {
      headers: { "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to delete user" }), {
      headers: { "Content-Type": "application/json" },
      status: 500,
    });
  }
}

export async function PATCH(request) {
  try {
    // Get the request body
    const body = await request.json();

    // Check if ID is provided
    if (!body.id) {
      return new Response(JSON.stringify({ error: "ID is required" }), {
        headers: { "Content-Type": "application/json" },
        status: 400,
      });
    }

    // Simulate finding user in database
    const user = {
      id: Number(body.id),
      name: "Original Name",
      email: "original@email.com",
    };

    // Apply partial updates
    const updatedUser = {
      ...user,
      ...body,
      id: Number(body.id), // Ensure ID remains a number
    };

    return new Response(JSON.stringify(updatedUser), {
      headers: { "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to update user" }), {
      headers: { "Content-Type": "application/json" },
      status: 500,
    });
  }
}

export async function OPTIONS(request) {
  try {
    // Define the allowed methods
    const allowedMethods = [
      "GET",
      "POST",
      "PUT",
      "DELETE",
      "PATCH",
      "HEAD",
      "OPTIONS",
    ];

    return new Response(null, {
      headers: {
        Allow: allowedMethods.join(", "),
        "Access-Control-Allow-Methods": allowedMethods.join(", "),
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Max-Age": "86400", // 24 hours cache
      },
      status: 204, // No Content
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ error: "Failed to retrieve options" }),
      {
        headers: { "Content-Type": "application/json" },
        status: 500,
      }
    );
  }
}