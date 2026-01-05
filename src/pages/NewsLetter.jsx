import axios from 'axios';
import React from 'react';
import { Form, redirect, useNavigation } from 'react-router-dom';
import { toast } from 'react-toastify';

const path = 'https://www.course-api.com/cocktails-newsletter';

export const action = async ({ request }) => {
  try {
    const data = await request.formData();
    const entries = Object.fromEntries(data);
    const response = await axios.post(path, entries);
    toast.success(response.data.msg);
    return redirect('/');
  } catch (error) {
    toast.error(error?.response?.data?.msg);
    return error;
  }
};

function NewsLetter() {
  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';
  return (
    <Form className="form" method="post">
      <div className="form-label form-row">NewsLetter</div>
      <div className="form-row">
        <span className="form-label">Name</span>
        <input
          type="text"
          className="form-input"
          name="name"
          id="name"
          required
        />
      </div>
      <div className="form-row">
        <span className="form-label">Last Name</span>
        <input
          type="text"
          className="form-input"
          name="lastName"
          id="lastName"
          required
        />
      </div>
      <div className="form-row">
        <span className="form-label">Email</span>
        <input
          className="form-input"
          type="text"
          name="email"
          id="email"
          defaultValue="test@test.com"
          required
        />
      </div>
      <div>
        <button className="btn" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'submitting' : 'submit'}
        </button>
      </div>
    </Form>
  );
}

export default NewsLetter;
