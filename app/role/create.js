const AWS = require('aws-sdk');

const dynamoDb = new AWS.DynamoDB.DocumentClient();
const TABLE_NAME = process.env.ROLES_TABLE || 'Roles';

exports.handler = async (event) => {
  try {
    const body = typeof event.body === 'string' ? JSON.parse(event.body) : event.body;
    const { name, permissions } = body || {};

    if (!name) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Role name is required' }),
      };
    }

    const role = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
      name,
      permissions: Array.isArray(permissions) ? permissions : [],
      createdAt: new Date().toISOString(),
    };

    await dynamoDb.put({
      TableName: TABLE_NAME,
      Item: role,
    }).promise();

    return {
      statusCode: 201,
      body: JSON.stringify({ data: role }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message || 'Could not create role' }),
    };
  }
};
