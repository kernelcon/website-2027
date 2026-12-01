import { Fragment, useEffect } from 'react';
import './Training.scss';

import { trainingConfig as config } from '../../content';
import { img } from '../../static/images';

interface Instructor {
  id: string;
  name: string;
  workplace?: string;
  twitter_handle?: string;
  linkedin_handle?: string;
  website?: string;
  image_name?: string;
  bio?: string;
}

interface Course {
  title: string;
  days: number;
  time: string;
  description: {
    long_form?: string;
    short_form: string;
  };
  prerequisites?: string;
  equipment?: string;
  whoshouldattend?: string;
}

interface TrainingItem {
  id: string;
  hide?: boolean;
  day?: number;
  price: string;
  hook: string;
  instructors: Instructor[];
  course: Course;
}

const baseUrl = 'training';
const dayOne = { short: 'Mon, Mar 2', long: 'Monday, March 2nd' };
const dayTwo = { short: 'Tue, Mar 3', long: 'Tuesday, March 3rd' };
const trainingYear = '2027';

const createMarkup = (html: string) => ({ __html: html });

const isTwoDay = (item: TrainingItem) => item.course.days > 1;

const shortDates = (item: TrainingItem) =>
  isTwoDay(item) ? 'Mar 2–3' : item.day === 2 ? dayTwo.short : dayOne.short;

const longDates = (item: TrainingItem) =>
  isTwoDay(item)
    ? `${dayOne.long} and ${dayTwo.long}, ${trainingYear}`
    : `${item.day === 2 ? dayTwo.long : dayOne.long}, ${trainingYear}`;

const sortName = (name: string) => name.replace(/^Dr\.\s+/, '');

const initials = (name: string) =>
  sortName(name).split(/\s+/).map((part) => part[0]).join('').slice(0, 2);

const Avatar = ({ instructor, size }: { instructor: Instructor; size: 'sm' | 'lg' }) => (
  <span className={`trn-avatar trn-avatar-${size}`}>
    {instructor.image_name
      ? <img src={img(instructor.image_name)} alt='' loading='lazy' />
      : <span className='trn-avatar-initials' aria-hidden>{initials(instructor.name)}</span>}
  </span>
);

const RegisterButton = ({ small }: { small?: boolean }) => (
  <a className={`trn-cta${small ? ' trn-cta-sm' : ''}`} href='/register'>
    Register for training
  </a>
);

const LineupBlock = ({ item }: { item: TrainingItem }) => (
  <a
    href={`/${baseUrl}#${item.id}`}
    className={`trn-block ${isTwoDay(item) ? 'trn-block-two' : `trn-block-one trn-block-day${item.day ?? 1}`}`}
  >
    <span className='trn-block-when'>{isTwoDay(item) ? '2 days' : '1 day'} · {shortDates(item)}</span>
    <span className='trn-block-title'>{item.course.title}</span>
    <span className='trn-block-hook'>{item.hook}</span>
    <span className='trn-block-foot'>
      <span className='trn-block-trainer'>
        {item.instructors.map((instructor) => (
          <Fragment key={instructor.id}>
            <Avatar instructor={instructor} size='sm' />
            <span>{instructor.name}</span>
          </Fragment>
        ))}
      </span>
      <span className='trn-block-price'>{item.price}</span>
    </span>
  </a>
);

const Training = () => {
  useEffect(() => {
    if (!window.location.hash) return;
    const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    target?.scrollIntoView();
  }, []);

  const courses = (config as TrainingItem[]).filter((item) => !item.hide);
  const twoDay = courses.filter(isTwoDay);
  const dayOneOnly = courses.filter((c) => !isTwoDay(c) && c.day !== 2);
  const dayTwoOnly = courses.filter((c) => !isTwoDay(c) && c.day === 2);

  const trainers: { instructor: Instructor; courses: TrainingItem[] }[] = [];
  courses.forEach((item) => {
    item.instructors.forEach((instructor) => {
      const existing = trainers.find((t) => t.instructor.id === instructor.id);
      if (existing) existing.courses.push(item);
      else trainers.push({ instructor, courses: [item] });
    });
  });
  trainers.sort((a, b) => sortName(a.instructor.name).localeCompare(sortName(b.instructor.name)));

  return (
    <div className='trn-page'>
      <div className='container'>
        <div className='venue-section'>
          <div className='page-header'>
            <span className='page-pre-label'>Pre-conference · Hilton Omaha</span>
            <h1>Hands-On <span>Training</span></h1>
            <div className='page-sub'>MAR 2–3, 2027 · {courses.length} courses · Two days before the conference</div>
            <div className='page-rule' />
          </div>

          <div className='trn-intro'>
            <p className='trn-lede'>
              Spend a day or two learning from practitioners who do this for a living. In-person, hands-on classes,
              priced so you don't need a corporate training budget to get in. And every training ticket{' '}
              <strong>includes a full Kernelcon conference badge</strong> for Mar 4–5. No separate badge to buy.
            </p>
            <ul className='trn-included'>
              <li><strong>Full conference badge</strong> for Mar 4–5 with every training pass</li>
              <li><strong>World-class instructors</strong> who teach at the biggest security conferences on the planet</li>
              <li><strong>Breakfast, Lunch, and Snacks</strong> on every training day</li>
              <li><strong>Kernel of Completion</strong> signed by your trainer</li>
            </ul>
            <RegisterButton />
          </div>

          <section className='trn-lineup' aria-label='Training schedule'>
            <div className='trn-board'>
              <div className='trn-board-day trn-board-day1'>
                <span>Monday</span> Mar 2
              </div>
              <div className='trn-board-day trn-board-day2'>
                <span>Tuesday</span> Mar 3
              </div>
              {twoDay.map((item) => <LineupBlock key={item.id} item={item} />)}
              {dayOneOnly.map((item) => <LineupBlock key={item.id} item={item} />)}
              {dayTwoOnly.map((item) => <LineupBlock key={item.id} item={item} />)}
            </div>
            {dayOneOnly.length > 0 && dayTwoOnly.length > 0 && (
              <p className='trn-board-note'>
                The one-day courses run on different days, so you can take {dayOneOnly[0].course.title} on Monday and {dayTwoOnly[0].course.title} on Tuesday.
              </p>
            )}
          </section>

          <section className='trn-courses' aria-label='Course details'>
            <h2 className='trn-section-title'>Course details</h2>
            {courses.map((item) => (
              <article className={`trn-course ${isTwoDay(item) ? 'trn-course-two' : 'trn-course-one'}`} key={item.id} id={item.id}>
                <header className='trn-course-head'>
                  <div>
                    <div className='trn-course-when'>{isTwoDay(item) ? '2-day course' : '1-day course'} · {longDates(item)} · {item.course.time.replace(', with one hour lunch break', '')}</div>
                    <h3 className='trn-course-title'>{item.course.title}</h3>
                  </div>
                  <div className='trn-course-price'>{item.price}</div>
                </header>

                <p className='trn-course-hook'>{item.hook}</p>

                <div className='trn-course-trainers'>
                  <div className='trn-course-trainer-list'>
                  {item.instructors.map((instructor) => (
                    <a key={instructor.id} className='trn-course-trainer' href={`/${baseUrl}#trainer-${instructor.id}`}>
                      <Avatar instructor={instructor} size='sm' />
                      <span>
                        <span className='trn-course-trainer-name'>{instructor.name}</span>
                        {instructor.workplace && <span className='trn-course-trainer-org'>{instructor.workplace}</span>}
                      </span>
                    </a>
                  ))}
                  </div>
                  <RegisterButton small />
                </div>

                <div className='trn-course-body'>
                  <div className='trn-course-desc'>
                    <div className='trn-text' dangerouslySetInnerHTML={createMarkup(item.course.description.short_form)} />
                    {item.course.description.long_form && (
                      <div className='trn-text' dangerouslySetInnerHTML={createMarkup(item.course.description.long_form)} />
                    )}
                  </div>
                  <dl className='trn-course-facts'>
                    {item.course.whoshouldattend && <>
                      <dt>Who it's for</dt>
                      <dd className='trn-text' dangerouslySetInnerHTML={createMarkup(item.course.whoshouldattend)} />
                    </>}
                    {item.course.prerequisites && <>
                      <dt>Prerequisites</dt>
                      <dd className='trn-text' dangerouslySetInnerHTML={createMarkup(item.course.prerequisites)} />
                    </>}
                  </dl>
                </div>

                {item.course.equipment && (
                  <div className='trn-course-bring'>
                    <div className='trn-course-bring-title'>What to bring</div>
                    <div className='trn-text' dangerouslySetInnerHTML={createMarkup(item.course.equipment)} />
                  </div>
                )}
              </article>
            ))}
          </section>

          <section className='trn-trainers' aria-labelledby='trn-trainers-heading'>
            <h2 id='trn-trainers-heading' className='trn-section-title'>The trainers</h2>
            <div className='trn-trainer-grid'>
              {trainers.map(({ instructor, courses: taught }) => (
                <div className='trn-trainer' key={instructor.id} id={`trainer-${instructor.id}`}>
                  <div className='trn-trainer-head'>
                    <Avatar instructor={instructor} size='lg' />
                    <div>
                      <h3 className='trn-trainer-name'>{instructor.name}</h3>
                      {instructor.workplace && <div className='trn-trainer-org'>{instructor.workplace}</div>}
                      <div className='trn-trainer-links'>
                        {instructor.twitter_handle && (
                          <a href={`https://x.com/${instructor.twitter_handle.replace(/^@/, '')}`} target='_blank' rel='noopener noreferrer'>{instructor.twitter_handle}</a>
                        )}
                        {instructor.linkedin_handle && (
                          <a href={`https://www.linkedin.com/in/${instructor.linkedin_handle}`} target='_blank' rel='noopener noreferrer'>LinkedIn</a>
                        )}
                        {instructor.website && (
                          <a href={instructor.website} target='_blank' rel='noopener noreferrer'>{instructor.website.replace(/^https?:\/\//, '')}</a>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className='trn-trainer-teaching'>
                    Teaching{' '}
                    {taught.map((item, idx) => (
                      <Fragment key={item.id}>
                        {idx > 0 && ' and '}
                        <a href={`/${baseUrl}#${item.id}`}>{item.course.title}</a>
                      </Fragment>
                    ))}
                  </div>
                  {instructor.bio && <div className='trn-text trn-trainer-bio' dangerouslySetInnerHTML={createMarkup(instructor.bio)} />}
                </div>
              ))}
            </div>
          </section>

          <div className='trn-closer'>
            <p>Seats in each class are limited. Grab your spot early.</p>
            <RegisterButton />
          </div>
        </div>

        {/* Hidden until 2027 workshops are announced
          <div className='venue-section' style={{ marginTop: '60px' }}>
            <h3>Workshops</h3>
            <div>
              <br /><p>In addition to our comprehensive training courses, Kernelcon offers specialized workshops that provide unique learning opportunities. These workshops are designed to expand your skillset beyond traditional security topics and explore exciting intersections of technology and communication.</p>
            </div>
            
            <div className='training-card'
              key='ham-radio-workshop'
              id='ham-radio-workshop'>
              <a href={`/${baseUrl}#ham-radio-workshop`}>
                <div className='training-title'>
                  <span>Ham Radio Workshop</span>
                  <span>$370*</span>
                </div>
              </a>
              <div className='training-notes'>
                <div className='training-notes-left'>
                  <div className='training-format'>
                    <div className='training-heading'>Format:</div>
                    <div>1 day workshop</div>
                  </div>
                  <div className='training-format'>
                    <div className='training-heading'>Date:</div>
                    <div>Tuesday, March 3rd, 2027</div>
                  </div>
                  <div className='training-format'>
                    <div className='training-heading'>Pricing:</div>
                    <div>Ham workshop included FREE with special Kernelcon registration</div>
                  </div>
                </div>
                <div className='training-notes-right'>
                  <a
                    className="cybr-btn btn-bottom"
                    target="_blank"
                    rel="noopener noreferrer"
                    href="/register">
                    Register Now
                    <span aria-hidden className="cybr-btn__glitch">
                      Register Now
                    </span>
                  </a>
                </div>
              </div>

              <div className='training-equipment'>
                <div className='training-heading'>Description:</div>
                <div className='training-text'>
                  <p>Get ready to dive into the fascinating world of amateur radio! This hands-on Ham Radio Workshop takes place the day before Kernelcon kicks off, giving you the perfect opportunity to expand your communication skills and explore a critical technology that bridges emergency response, cybersecurity, and off-grid communication.</p>
                  <p>Whether you're interested in emergency communications, radio frequency security, or just want to learn a new skill that connects you to a global community of operators, this workshop will get you started on your ham radio journey. You'll learn the fundamentals of radio operation, licensing requirements, equipment basics, and practical communication techniques.</p>
                  <p><strong>Upon completion of this workshop, attendees will be qualified to test for their HAM radio license</strong> - opening doors to a world of communication possibilities and emergency preparedness skills that complement your security expertise.</p>
                  <p style={{ marginTop: '15px', fontStyle: 'italic' }}>*$370 covers a Kernelcon conference ticket with the Ham Radio Workshop included at no additional cost. This special registration includes overhead and operating costs for both the conference and workshop.</p>
                </div>
              </div>
            </div>
          </div>
          */}
      </div>
    </div>
  );
};

export default Training;
