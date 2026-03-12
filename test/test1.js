const request = require('supertest');
const { expect } = require('chai'); 
const app = require('../index');

describe('Backend API CRUD Tests', function() {
  let createdCourseId;

  it('1) should return API is running message at GET /', async function() {
    const res = await request(app).get('/');
    expect(res.status).to.equal(200);
    expect(res.text).to.equal('Online Course Management System API is running.');
  });

  it('2) should fetch all courses from GET /course', async function() {
    const res = await request(app).get('/course');
    expect(res.status).to.equal(200);
    expect(res.body).to.be.an('array');
  });

  it('3) should create a new course via POST /course', async function() {
    const newCourse = {
      title: 'Mocha Chai Testing Course',
      description: 'Learn how to test Node.js backend with Mocha',
      duration: 10,
      lecturer: 'Test User',
      category: 'Coding',
      promote: false,
      courselmage: 'test.png'
    };

    const res = await request(app).post('/course').send(newCourse);
    expect(res.status).to.equal(201);
    expect(res.body).to.have.property('message', 'Course added successfully');
    expect(res.body).to.have.property('id');
    
    
    createdCourseId = res.body.id; 
  });

  it('4) should update course details via PUT /course/:id', async function() {
    const updatedCourse = {
      title: 'Mocha Chai Testing Course (Updated)',
      description: 'Updated description',
      duration: 15,
      lecturer: 'Test User',
      category: 'Coding',
      promote: true,
      courselmage: 'test.png'
    };

    const res = await request(app).put(`/course/${createdCourseId}`).send(updatedCourse);
    expect(res.status).to.equal(200);
    expect(res.body).to.have.property('message', 'Course updated successfully');
  });

  it('5) should delete a course via DELETE /course/:id', async function() {
    const res = await request(app).delete(`/course/${createdCourseId}`);
    expect(res.status).to.equal(200);
    expect(res.body).to.have.property('message', 'Course deleted successfully');
  });
});