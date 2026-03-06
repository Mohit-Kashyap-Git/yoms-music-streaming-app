const chai = require('chai');
const chaiHttp = require('chai-http');
const app = require('../server');

chai.use(chaiHttp);
const { expect } = chai;

describe('Basic route', () => {
  it('should return welcome message', (done) => {
    chai
      .request(app)
      .get('/')
      .end((err, res) => {
        expect(res).to.have.status(200);
        // root page renders an HTML page – just make sure the response contains the app name
        expect(res.text).to.include('Music Streaming');
        done();
      });
  });
});